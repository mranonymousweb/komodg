import Constants from "@/constants/global-constants";
import { useRuntimeConfig } from "nuxt/app";

export const useEcho = () => {
  const openedChannels = ref([]);

  const echoConnected = ref(false);
  const echoError = ref(null);
  const echo = ref(null);
  const config = useRuntimeConfig();
  const chatMode = config.public.chatMode || "polling";

  const initEcho = () => {
    if (echo.value) return;
    else if (window.echo) return (echo.value = window.echo);

    const token = useCookie(`${Constants.STORE_KEY}-token`);

    try {
      const Echo = require("laravel-echo");
      const Pusher = require("pusher-js");
      window.Pusher = Pusher;

      echo.value = new Echo({
        broadcaster: "reverb",
        key: config.public.reverbAppKey,
        wsHost: config.public.reverbHost,
        wsPort: config.public.reverbPort ?? 80,
        wssPort: config.public.reverbPort ?? 443,
        forceTLS: (config.public.reverbScheme ?? "https") === "https",
        enabledTransports: ["ws", "wss"],
        // encrypted: false,
        // disableStats: false,
        authorizer: (channel) => {
          return {
            authorize: (socketId, callback) => {
              fetch(`${config.public.baseUrlFa}/broadcasting/auth`, {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${token.value.token}`,
                  "content-type": "application/json",
                },
                body: JSON.stringify({
                  socket_id: socketId,
                  channel_name: channel.name,
                }),
              })
                .then((response) => response.json())
                .then((data) => callback(false, data))
                .catch((error) => callback(true, error));
            },
          };
        },
      });

      window.echo = echo.value;
    } catch (error) {
      console.error("Error initializing Laravel Echo:", error);
      echoError.value = error;
    }

    return echo;
  };

  const initLoggers = () => {
    echo.value.connector.pusher.connection.bind("connected", () => {
      console.log("✅ Connected to Laravel Echo");
      echoConnected.value = true;
      echoError.value = null;
    });

    echo.value.connector.pusher.connection.bind("dechoconnected", () => {
      console.log("❌ Dechoconnected from Laravel Echo");
      echoConnected.value = false;
    });

    echo.value.connector.pusher.connection.bind("error", (error) => {
      console.error("❌ Laravel Echo connection error:", error);
      echoError.value = error;
      echoConnected.value = false;
    });
  };

  const openPrivateChannel = (channelName, listeners = {}) => {
    if (!channelName) return;

    if (!echo.value && chatMode == "socket") initEcho();

    if (openedChannels.value.find((channel) => channel.name === channelName))
      return;

    try {
      const channel = echo.value.private(channelName);

      Object.entries(listeners).forEach(([event, callback]) => {
        if (event === "notification") channel.notification(callback);
        else channel.listen(event, callback);
      });

      openedChannels.value.push({ name: channelName, channel });
    } catch (error) {
      console.error(`Error opening private channel ${channelName}:`, error);
    }
  };

  const closePrivateChannel = (channelName) => {
    if (!echo.value) return;

    try {
      echo.value.leave(channelName);
      openedChannels.value = openedChannels.value.filter(
        (c) => c.name !== channelName,
      );
    } catch (error) {
      console.error(`Error closing private channel ${channelName}:`, error);
    }
  };

  const disconnectOpenedChannels = () => {
    if (!echo.value) return;

    openedChannels.value.forEach((c) => echo.value.leave(c.name));
    openedChannels.value = [];
  };

  const disconnectAll = () => {
    if (!echo.value) return;

    try {
      echo.value.disconnect();
      echoConnected.value = false;
    } catch (error) {
      console.error("Error disconnecting:", error);
    }
  };

  onMounted(() => {
    if (chatMode == "socket") initEcho();
  });

  onBeforeUnmount(() => {
    disconnectOpenedChannels();
  });

  return {
    echo: readonly(echo),
    echoConnected,
    echoError,
    initLoggers,
    disconnectAll,
    openPrivateChannel,
    closePrivateChannel,
    disconnectOpenedChannels,
  };
};
