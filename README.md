# Introduction 
TODO: Give a short introduction of your project. Let this section explain the objectives or the motivation behind this project. 

# Getting Started
TODO: Guide users through getting your code up and running on their own system. In this section you can talk about:
1.	Installation process
2.	Software dependencies
3.	Latest releases
4.	API references

# Build and Test
TODO: Describe and show how to build your code and run the tests. 

# MCP Setup

This repo now includes a local Model Context Protocol (MCP) server for Playwright workflows.

## What was added

- MCP server: mcp/server.mjs
- VS Code MCP config: .vscode/mcp.json
- NPM script: `npm run mcp:start`

## Install dependencies

Run `npm install`.

## Start MCP server manually

Run `npm run mcp:start`.

## Tools exposed by the server

- `list_playwright_specs` — lists `*.spec.js` files under `tests/`
- `run_playwright` — runs Playwright tests by target path with optional grep/headed flags

# Contribute
TODO: Explain how other users and developers can contribute to make your code better. 

If you want to learn more about creating good readme files then refer the following [guidelines](https://docs.microsoft.com/en-us/azure/devops/repos/git/create-a-readme?view=azure-devops). You can also seek inspiration from the below readme files:
- [ASP.NET Core](https://github.com/aspnet/Home)
- [Visual Studio Code](https://github.com/Microsoft/vscode)
- [Chakra Core](https://github.com/Microsoft/ChakraCore)