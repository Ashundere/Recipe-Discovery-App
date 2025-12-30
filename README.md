# Recipe Discovery App

This is a recipe discovery app created using React and Typescript

### Description

This app allows one to look up a recipe by category or by search, and to collect a list of favorite recipes.

## Getting Started

### Dependencies
None!

### Authors

Devon Jones

Github: [@Ashundere](https://github.com/Ashundere)

## Version History

0.1
-Initial Release


## Acknowledgments

JS MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript

W3Schools: https://www.w3schools.com/

Typescript/React Cheatsheet: https://github.com/typescript-cheatsheets/react

The Meal DB: https://www.themealdb.com/api.php

## Reflection

The most challenging part of the process for me was getting my favorites to save to local storage. I managed to figure out after a while that the way I was trying to do it broke the rules of hooks. I realized I needed to use my useLocalStorage hook on its own, and not within a useState or useEffect hook. Because of this discovery, I realized that I needed to ensure my useLocalStorage hook was fully able to manage my localStorage state. During this process, I realized I also needed to work on my useFetch hook. I had originally made it similar to the examples from class, but without the error and loading features. I went back and added those in, because I realized that without the error feature at least I was having a hard time figuring out why my data wasn't being displayed. I also realized afterwards that the reason my data wasn't being displayed was because the api call was using a url without the http:// on it, which was causing it to fail. 