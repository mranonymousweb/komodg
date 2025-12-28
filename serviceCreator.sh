#!/bin/bash

if [ -z "$1" ]; then
  read -p "Enter the service name: " serviceName

  if [ -z "$serviceName" ]; then
      echo "Error: Please enter a service name."
      read -n 1 -s -r -p "Press any key to continue..."
      exit 1
  fi
else
  serviceName="$1"
fi

serviceFolder="./app/services"
fileName="$serviceFolder/$serviceName.js"

convertToPlural() {
    word="$serviceName"
    last_two_chars="${word: -2}"
    last_char="${word: -1}"
    if [ "$last_two_chars" = "ch" ]; then
        plural="${word}es"
    elif [ "$last_two_chars" = "ay" ]; then
        plural="${word}s"
    elif [ "$last_char" = "y" ]; then
        plural="${word%?}ies"
    else
        plural="${word}s"
    fi
    pluralName="$plural"
}

convertToPlural

./composableCreator.sh $serviceName

echo 'import { useApi } from "@/composables/api";' > "$fileName"
echo '' >> "$fileName"
echo "const baseAPI = \"$pluralName\";" >> "$fileName"
echo '' >> "$fileName"
echo 'const methods = {' >> "$fileName"
echo '  get: (slug, params = {}) =>' >> "$fileName"
echo '    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, { params }),' >> "$fileName"
echo '' >> "$fileName"
echo '  create: (data, params = {}) =>' >> "$fileName"
echo '    useApi().post(`/${baseAPI}`, data, { params }),' >> "$fileName"
echo '' >> "$fileName"
echo '  update: (data, slug, params = {}) =>' >> "$fileName"
echo '    useApi().patch(`/${baseAPI}/${slug}`, data, { params }),' >> "$fileName"
echo '' >> "$fileName"
echo '  destroy: (slug, params = {}) =>' >> "$fileName"
echo '    useApi().delete(`/${baseAPI}/${slug}`, { params }),' >> "$fileName"
echo '};' >> "$fileName"
echo '' >> "$fileName"
echo 'export default {' >> "$fileName"
echo '  ...methods,' >> "$fileName"
echo '};' >> "$fileName"

fileName="$serviceFolder/index.js"

search_line="const services = mergeServices({"

inserted=""

while IFS= read -r line; do
    echo "$line" | grep -q "$search_line"
    if [ $? -ne 0 ]; then
        if [ "$inserted" == "true" ]; then
            echo "$line" | grep -q "};"
            if [ $? -eq 0 ]; then
                echo "$line"
                # echo ""
                inserted=false
            else
                echo "$line"
            fi
        else
            echo "$line"
        fi
    else
        echo "$search_line"
        echo "  $serviceName: require(\"./$serviceName\"),"
        inserted=true
    fi
done < "$fileName" > "${fileName}temp"

cd $serviceFolder || exit

mv -f index.jstemp index.js

read -n 1 -s -r -p "Press any key to continue..."