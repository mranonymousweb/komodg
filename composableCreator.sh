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

composableFolder="./app/composables/models/$serviceName"
composableFileName="$composableFolder/api.js"

convertFirstLetterToUpper() {
    word="$serviceName"
    first_letter_upper=$(echo "${word:0:1}" | tr '[:lower:]' '[:upper:]')
    rest_of_word="${word:1}"
    capitalizedName="${first_letter_upper}${rest_of_word}"
}

pluralize() {
  local word="$1"
  local lower_word=$(echo "$word" | tr '[:upper:]' '[:lower:]')

  # Handle irregular plurals
  declare -A irregulars=(
    [child]="children"
    [man]="men"
    [woman]="women"
    [person]="people"
    [mouse]="mice"
    [goose]="geese"
    [tooth]="teeth"
    [foot]="feet"
  )

  if [[ -n ${irregulars[$lower_word]} ]]; then
    echo "${irregulars[$lower_word]}"
    return
  fi

  # Words ending in -s, -x, -z, -ch, or -sh add -es
  if [[ "$word" =~ (s|x|z|ch|sh)$ ]]; then
    echo "${word}es"
    return
  fi

  # Words ending in consonant + y change to -ies
  if [[ "$word" =~ [^aeiou]y$ ]]; then
    echo "${word%y}ies"
    return
  fi

  # Words ending in -f or -fe change to -ves
  if [[ "$word" =~ (f|fe)$ ]]; then
    echo "${word%f}ves"
    return
  fi

  # Default rule: add -s
  echo "${word}s"
}

# capitalizedName 
convertFirstLetterToUpper

pluralLowerName=$(pluralize $serviceName)
pluralUpperName=$(pluralize $capitalizedName)

composableContent=$(cat <<EOF
import { useGlobalApi } from "@/composables/models/globalApi";

const model = "${serviceName}";

/**
 * @typedef {Object} ${serviceName}Api
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loading${capitalizedName} - Indicates if ${serviceName} is loading
 * @property {Ref<Object>}    ${serviceName} - ${serviceName} data
 * @property {Ref<Array>}     ${pluralLowerName} - ${serviceName} list
 * @property {Ref<number>}    ${pluralLowerName}Page - current page for ${serviceName} list (if it's noPaginated)
 * @property {Ref<number>}    ${pluralLowerName}PagesLength - ${serviceName} list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       get${capitalizedName} - get a single ${serviceName}
 * @property {function}       get${pluralUpperName} - get a list of ${pluralLowerName}
 * @property {function}       getUser${pluralUpperName} - get a list ${pluralLowerName} which are created by current user
 * @property {function}       getAll${pluralUpperName} - get a noPaginated list of ${pluralLowerName}
 * @property {function}       create${capitalizedName} - create a ${serviceName}
 * @property {function}       update${capitalizedName} - update a ${serviceName}
 * @property {function}       destroy${capitalizedName} - delete a ${serviceName}
 */

/**
 * @returns {${serviceName}Api} - An object with properties and functions based on the model
 */

export const use${capitalizedName}Api = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
  };
};
EOF
)

mkdir -p "$composableFolder"

if [ ! -f "$composableFileName" ]; then
    echo "$composableContent" > "$composableFileName"
else
    echo "!!!File already exists: $composableFileName"
fi