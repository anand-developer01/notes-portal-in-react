const isHighlighted = 'MERN-notes'
const Links1 = 'MERN-notes'
const Links2 = 'mongodb-notes'
const Links3 = 'expressjs-notes'
const Links4 = 'javascript-projects'

export const mernData = {
  mernNote: [

    {
      id: 1,
      title: "aff intro",
      note: [
        {
          text1: `
Senior MERN Stack Developer Interview Preparation Guide

Since you're aiming for a Senior MERN Stack Developer role, your interview will likely cover React.js, Node.js, MongoDB, Express.js, system design, performance optimization, and DevOps. Below is a structured roadmap to help you prepare effectively.
📌 <b>1. React.js & Frontend Topics</b>
✅ Core React Concepts

    React Hooks (useState, useEffect, useContext, useReducer, useMemo, useCallback)

    Component Lifecycle & Performance Optimization (React.memo, lazy loading, suspense)

    Reusable Components & Design Patterns (HOC, Render Props, Compound Components)

    React Context vs. Redux (When to use which?)

    State Management (Redux Toolkit, Zustand, Recoil)

    React with TypeScript (Types for props, state, context, and Redux)

✅ UI Performance Optimization

    Code Splitting & Lazy Loading (React.lazy, Suspense)

    Virtual DOM & Reconciliation

    Optimizing Rerenders (React.memo, useMemo, useCallback)

    Debouncing & Throttling in Input Fields

✅ React with APIs

    REST vs. GraphQL API Integration

    Handling Authentication (JWT, OAuth, Session Management)

    WebSockets for Real-Time Applications

✅ Testing & Automation

    Jest & React Testing Library

    Playwright or Cypress for UI Automation Testing

📌 <b>2. Node.js & Backend Topics</b>
✅ Core Node.js Concepts
    Event Loop, Callbacks, Promises, Async/Await
    Streams & Buffer
    Cluster & Worker Threads for Performance
✅ Express.js & API Development
    Middleware, Error Handling, Logging
    Authentication & Authorization (JWT, OAuth)
    Rate Limiting & Security Best Practices
    WebSockets with socket.io
✅ Database & MongoDB
    Schema Design & Indexing in MongoDB
    Aggregation Pipeline for Complex Queries
    Transactions & ACID Compliance in MongoDB
    Mongoose ODM

✅ Caching & Performance Optimization
    Redis for Caching & Session Management
    Query Optimization using Indexes
    Load Balancing & Reverse Proxy (Nginx)

📌 <b>3. System Design & Architecture</b>
✅ High-Level System Design

    Designing Scalable Applications (Microservices vs. Monolith)

    Database Scaling (Sharding, Replication, Partitioning)

    Load Balancing & CDN (NGINX, CloudFront)

    WebSockets for Real-Time Communication

    Serverless with AWS Lambda or Firebase

📌 <b>4. DevOps & Deployment</b>
✅ CI/CD & Deployment

    Docker & Kubernetes

    AWS Services (EC2, S3, Lambda, RDS, DynamoDB)

    GitHub Actions for CI/CD

    Logging & Monitoring (ELK Stack, Prometheus, Grafana)

📌 <b>5. Coding & DSA (JavaScript)</b>
✅ Problem-Solving Skills

    JavaScript Array & String Manipulation

    Recursion, Sliding Window, Two-Pointer, HashMaps

    Tree & Graph Traversal

    Big-O Analysis for Performance

Practice coding on:

    LeetCode (Medium/Hard)

    HackerRank

    CodeSignal

📌 <b>6. Behavioral & System Design Interview</b>
✅ Behavioral Questions

    "Tell me about a challenging project."

    "How do you handle conflicts in a team?"

    "How do you mentor junior developers?"

    "Describe a time when you optimized a slow application."

✅ System Design Questions

    How would you design an e-commerce system (like Flipkart)?

    How would you design a chat application (like WhatsApp)?

    How would you scale a URL shortener (like Bit.ly)?

    How would you optimize a search feature in a large dataset?

🚀 Action Plan for You

    Solve 1-2 DSA Problems Daily (LeetCode Medium)

    Revise MERN Stack Concepts Daily

    Build a Scalable Full-Stack Project

    Practice System Design Mock Interviews

    Prepare for Behavioral Interviews

    Stay Updated with Trends (Next.js, Serverless, AI Integration)
            `
        }
      ]
    },
    {
      id: 1,
      title: "how does work nodejs",
      note: [
        {
          text1: `we don't preffer for CPU intensive work, we prefer for I/O intensive work`,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      section: "Core Node.js Concepts",
      title: "Modules",
      note: [
        {
          text1: `<b>Modules</b>
                    A module is an encapsulated and reusable chunk of code that has its own context 
                    In node.js each file is treated as a separate module
                    In Node.js, modules are reusable blocks of code that can be included in a Node.js application. Modules help in structuring the application into smaller, manageable parts, allowing for better maintainability and code reuse.
                    1) Local Modules 
                    2) Built-in Modules ( Core Modules )
                    3) Third party modules
                    `,
          code1: ``
        },
        {
          text1: `<b>1. Local Modules</b>
Local modules are custom modules that you create within your own application to organize and separate your code. These are not part of Node.js's core library or third-party packages, but are rather created and maintained by you for specific functionalities within your project.

<b>Key Points</b>:
<b>Custom Modules</b>: You create local modules based on your application's requirements.
<b>Modularization</b>: Helps in organizing code into smaller, reusable chunks.
File-Based: Typically consists of one or more JavaScript files, and can export functions, objects, or data for use in other files.`,
          code1: ``
        },
        {
          text1: `<b>2. Built-in Modules ( Core Modules )</b>
These are modules that come pre-installed with Node.js. They are part of the Node.js runtime environment and do not need to be installed separately. These modules offer a wide variety of functionalities, such as file system operations, networking, URL parsing, etc.

1) http
2) fs (File System) 
3) path
4) events
5) os
6) url
7) util
8) stream
9) crypto
10) buffer
11) 10. querystring (legacy, replaced by URLSearchParams)

Other Useful Core Modules
timers – setTimeout, setInterval
zlib – compression (gzip, deflate)
dns – DNS lookup and resolution
net – TCP servers/clients
tls/https – secure communication
child_process – run system commands or spawn processes
readline – read user input line by line
`,
          code1: ``
        },
        {
          text1: `<b>Third party modules</b>
                    These are third-party modules that can be installed from npm (Node Package Manager) and used to add additional functionality to your Node.js application. Some popular external modules include
                    Third-party modules are modules created by the community that extend the functionality of Node.js. These modules are not part of Node.js, but you can install them using npm (Node Package Manager) or yarn. They can offer functionalities ranging from web frameworks to utilities for database connections, file uploads, authentication, and more.
                    express, mongoose, lodash, axios, socket.io
                    `,
          code1: ``
        },
        {
          text1: ``,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "Built-in HTTP Module",
      note: [
        {
          text1: `Node.js HTTP module is a built-in library that allows developers to create web servers, as well as communicate with other APIs using HTTP 1.1, HTTP 2, and HTTPS.
                    
                    The http module in Node.js is one of the core modules that allows you to create web servers and handle HTTP requests and responses. It is essential for building APIs, web applications, or any service that needs to interact over HTTP or HTTPS.

                    The HTTP module extends two built-in classes:
<b>Net module</b>
Provides network API for creating stream-based TCP servers or clients.
<b>Events module</b>
Provides an event-driven architecture using EventEmitter class.

<b>Key Features of the http Module</b>
<b>Create HTTP Servers</b>: The <b>http</b> module allows you to create an HTTP server to listen for incoming HTTP requests and send responses back to the clients.
<b>Handle HTTP Requests and Responses</b>: It provides APIs to parse incoming HTTP requests and send out HTTP responses.
<b>HTTP Methods</b>: The module allows handling different HTTP methods such as <b>GET, POST, PUT, DELETE,</b> etc.
<b>Custom Headers</b>: You can set custom headers and content in the HTTP response.

<b>Basic Usage of the http Module</b>
Here's how you can use the <b>http</b> module to create a simple HTTP server.
<b>Creating a Simple HTTP Server</b></b>:
<b>Import the <u>http</u> module</b>: You use the <b>require()</b> function to load the <b>http</b> module.
<b>Create the server</b>: Use the <b>http.createServer()</b> method to create a new HTTP server. The server takes a callback function that handles incoming requests and sends a response.
<b>Listen on a Port</b>: Use the <b>server.listen()</b> method to make the server listen on a specific port.

<b>http.createServer()</b>: Creates the HTTP server. The callback function <b>(req, res)</b> gets executed every time an incoming HTTP request is made.
<b>req</b>: Represents the incoming request object that contains data about the request.
<b>res</b>: Represents the outgoing response object, allowing you to send a response back to the client.
<b>res.writeHead(200, { 'Content-Type': 'text/plain' })</b>: Sends the response header with a status code 200 (OK) and specifies the response type as plain text.
<b>res.end()</b>: Ends the response and sends the data <b>('Hello, world!')</b> to the client.
<b>server.listen(3000)</b>: Listens for incoming connections on port <b>3000</b>.
`,
          code1: `const http = require('http');

// Create the server
const server = http.createServer((req, res) => {
  // Handle GET requests
  if (req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('This is a GET request\n');
  }
  
  // Handle POST requests
  else if (req.method === 'POST') {
    let body = '';

    req.on('data', chunk => {
      body += chunk;
    });

    req.on('end', () => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(\`Received POST data: \${body}\n\`);
    });
  }
  else {
    res.writeHead(405, { 'Content-Type': 'text/plain' });
    res.end('Method Not Allowed\n');
  }
});

// Listen on port 3000
server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});


// ----------- Ex : 2 ------------
const http = require('http');
const url = require('url');

// Create the server
const server = http.createServer((req, res) => {
  // Parse the URL
  const parsedUrl = url.parse(req.url, true);
  const { pathname, query } = parsedUrl;

  // Define routes
  if (pathname === '/api/greet' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Hello, world!' }));
  } 
  else if (pathname === '/api/user' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
    });

    req.on('end', () => {
      const user = JSON.parse(body);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: \`User \${user.name} created!\` }));
    });
  }
  else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(8010, () => {
  console.log('API server running on http://localhost:8010');
});

`
        },
        {
          text1: ``,
          code1: ``
        },
        {
          text1: `<b>For req (Request) Object</b>:
<b>req.get(headerName)</b>: Retrieve a request header by name.
<b>req.is(type)</b>: Check if the request body is of a specific content type.
<b>req.method</b>: HTTP method (e.g., GET, POST).
<b>req.query</b>: Query string parameters.
<b>req.body</b>: Request body (e.g., for POST, PUT requests).
<b>req.socket</b>: Access to the TCP socket for lower-level network info.
<b>req.accepts(types)</b>: Check if the client accepts the specified content type.
<b>req.on()</b>:
Used to listen for events related to the incoming request.
Common events include <b>data, end</b>, and <b>error</b>.
Helps in handling incoming data (e.g., chunks of the request body) and managing the request lifecycle.

<b>For res (Response) Object</b>:
<b>res.status(code)</b>: Set the HTTP status code for the response.
<b>res.send(body)</b>: Send a response body (string, object, array).
<b>res.json(body)</b>: Send a JSON response.
<b>res.sendFile(path)</b>: Send a file as the response.
<b>res.redirect(url)</b>: Redirect to another URL.
<b>res.setHeader(name, value)</b>: Set a header for the response.
<b>res.cookie(name, value, options)</b>: Set a cookie.
<b>res.clearCookie(name, options)</b>: Clear a cookie.
<b>res.write(chunk)</b>: Write a chunk to the response (used in streaming).
<b>res.end(data)</b>: End the response and optionally send data.
<b>res.setTimeout(ms, callback)</b>: Set a timeout for the response.
<b>res.flush()</b>: Flush the response to the client immediately.
<b>res.setHeader()</b>:

`,
          code1: ``
        },
      ]
    },
    {
      id: 1,
      title: "Node.js as a File Server",
      note: [
        {
          text1: ``,
          code1: ``
        },
        {
          text1: ``,
          code1: ``
        },
        {
          text1: `Ex : 1
                    <b>Use of Express</b>: This approach uses <b>Express</b> directly to handle the route <b>/file</b>. Express simplifies many aspects of routing, request handling, and error management.
<b>File Handling</b>: The code uses <b>fs.readFile()</b> to read the file into memory and then sends the file using <b>res.send()</b>.
<b>Content-Type</b>: The <b>Content-Type</b> header is set to <b>"PNG"</b>, which should ideally be <b>"image/png"</b>.
<b>Error Handling</b>: If the file is not found, it responds with <b>404 Not Found.</b>`,
          code1: `//----------- Ex : 1 ---------
                    // Useing Express js
                    const http = require('http');
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.get('/file', (req, res) => {
    const file = fs.readFile("./assets/wall.png", (err, file) => {
        if(err) res.status(404).end("Not found");
        res.set("Content-Type", "PNG");
        res.send(file)
    })
})




// ------------Ex : 2 ------------
const http = require('http');
const fs = require('fs');
const path = require('path');

// Create the server
const server = http.createServer((req, res) => {
    if (req.method !== 'GET') {
        res.statusCode = 501;
        res.setHeader("Content-Type", "text/plain");
        return res.end("Method not implemented");
    }

    const reqPath = req.url.toString().split("?")[0];
    // Check if the requested path matches the image
    if (reqPath === "/file") {
        const filePath = path.join(__dirname, 'assets', 'wall.png');

        // Stream the image file
        const stream = fs.createReadStream(filePath);

        stream.on("open", () => {
            res.setHeader("Content-Type", "image/png"); // Set content type to image/png
            stream.pipe(res); // Stream the file to the response
        });

        // Handle any error with file reading
        stream.on("error", (err) => {
            res.statusCode = 500;
            res.setHeader("Content-Type", "text/plain");
            res.end("Error reading the file.");
        });
    } else {
        // Handle case where file doesn't match
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/plain");
        res.end("File not found.");
    }
});

server.listen(8010, () => {
    console.log('API server running on http://localhost:8010');
});
`
        },
      ]
    },
    {
      id: 1,
      title: "URL Module",
      note: [
        {
          text1: ``,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "What is NPM?",
      note: [
        {
          text1: `NPM <b>(Node Package Manager)</b> is the default package manager for the Node.js runtime environment. It is a command-line tool that helps developers manage and share JavaScript code, libraries, and utilities that are used in a Node.js environment.

                    <b>Packages</b>
npm installs, updates and manages downloads of dependencies of your project. Dependencies are pre-built pieces of code, such as libraries and packages, that your Node.js application needs to work.

                    <b>NPM consists of two main parts:</b>
a CLI (command-line interface) tool for publishing and downloading packages, and
an online repository that hosts JavaScript packages

<b>Key Features of NPM</b>:
<b>Package Management</b>:
=> NPM allows developers to <b>install, manage, and share</b> libraries (also known as packages) of code. These packages can be anything from utility functions, frameworks (like Express), databases, and even build tools.
=> With NPM, you can easily add dependencies to your project, manage their versions, and ensure that your project works consistently across different environments.

<b>Repository</b>:
=> NPM provides an <b>online repository</b> (https://www.npmjs.com/) where developers can publish and share their packages with the global community. This repository has millions of packages available for use.
=> When you run the <b>npm install</b> command, it downloads packages from the <b>NPM registry</b>.

<b>Dependency Management</b>:
=> NPM allows you to declare dependencies (libraries your project needs) in a <b>package.json</b> file. This file tracks all the dependencies, along with their versions, for your project.
=> You can also specify which versions of dependencies are required or allowed using semantic versioning.

<b>Scripts</b>:
=> NPM allows you to define <b>scripts</b> in the <b>package.json</b> file. These scripts are commonly used for automation tasks like testing, building, or starting your project. For example, you can run <b>npm run test</b> to execute your test suite.

<b>Versioning and Updates</b>:
=> NPM helps you manage the versions of packages you install. You can define specific versions of packages or use a range of versions.
=> You can easily <b>update</b> dependencies by running <b>npm update</b>.

<b>Global vs Local Installation</b>:
=> You can install packages <b>globally</b> (making them available anywhere on your system) or locally (only within a specific project).
=> Global installations are typically used for command-line tools (e.g., <b>npm install -g webpack</b>), while local installations are for project-specific dependencies (e.g., <b>npm install express</b>).
`,
          code1: ``
        },
        {
          text1: `<b> package.json </b>
                    <b>package.json</b> is a <b>configuration file</b> that is essential in any Node.js project. It contains metadata about your project, including its name, version, dependencies, scripts, and more. This file is used by npm (Node Package Manager) to manage your project's dependencies and configuration, and it plays a key role in the development, testing, and deployment of a Node.js application.
                    
                    Every project in JavaScript - whether it's Node.js or a browser application - can be scoped as an npm package with its own package information and its <b>package.json</b> job to describe the project.

We can think of <b>package.json</b> as stamped labels on those npm good boxes that our army of Wombats delivers around.

<b>package.json</b> will be generated when <b>npm init</b> is run to initialise a JavaScript/Node.js project, with these basic metadata provided by developers:

<b>name</b>: the name of your JavaScript library/project. It should be a unique identifier (lowercase, with dashes or underscores allowed).
<b>version</b>: the version of your project. Often times, for application development, this field is often neglected as there's no apparent need for versioning opensource libraies. But still, it can come handy as a source of the deployment's version. Defines the version of the project using semantic versioning (major.minor.patch). Helps you track different versions of the project.

<b>^</b>: latest minor release. For example, a <b>^1.0.4</b> specification might install version <b>1.3.0</b> if that's the latest minor version in the <b>1</b> major series.
<b>~</b>: latest patch release. In the same way as <b>^</b> for minor releases, <b>~1.0.4</b> specification might install version <b>1.0.7</b> if that's the latest minor version in the <b>1.0</b> minor series.

<b>description</b>: the project's description
<b>license</b>: the project's license

<b>scripts</b>
<b>package.json</b> also supports a <b>scripts</b> property that can be defined to run command-line tools that are installed in the project's local context. For example, the <b>scripts</b> portion of an npm project can look something like this:

{
  "scripts": {
  "start": "node index.js",
    "build": "tsc",
    "format": "prettier --write **/*.ts",
    "format-check": "prettier --check **/*.ts",
    "lint": "eslint src/**/*.ts",
    "pack": "ncc build",
    "test": "jest",
    "all": "npm run build && npm run format && npm run lint && npm run pack && npm test"
  }
}
with <b>eslint, prettier, ncc, jest</b> not necessarily installed as global executables but rather as local to your project inside <b>node_modules/.bin/.</b>

<b>dependencies</b>:
Lists all the packages (and their versions) your project depends on to run.
These packages are installed when you run <b>npm install</b>

npm install &lt;package-name&gt;

"dependencies": {
  "express": "^4.17.1",
  "mongoose": "^5.9.1"
}
  
<b>devDependencies</b>:
Lists the packages needed for development purposes, such as testing libraries, build tools, or transpilers (e.g., Babel, Webpack).
These packages are not required in the production environment and can be installed with the <b>--dev</b> flag.

npm install &lt;package-name&gt; --save-dev

"devDependencies": {
  "mocha": "^8.0.0",
  "chai": "^4.2.0"
}
  

<b>package-lock.json</b>
This file describes the exact versions of the dependencies used in an npm JavaScript project. If <b>package.json</b> is a generic descriptive label, <b>package-lock.json</b> is an ingredient table.

<b>package-lock.json</b> is usually generated by the <b>npm install</b> command, and is also read by our NPM CLI tool to ensure reproduction of build environments for the project with <b>npm ci</b>.


<b>npm install</b>
This is the most commonly used command as we develop JavaScript/Node.js applications nowadays.

By default, <b>npm install &lt;package-name&gt;</b> will install the latest version of a package with the <b>^</b> version sign. An <b>npm install</b> within the context of an npm project will download packages into the project's <b>node_modules</b> folder according to <b>package.json</b> specifications, upgrading the package version (and in turn regenerating <b>package-lock.json</b>) wherever it can based on <b>^</b> and <b>~</b> version matching.

You can specify a global flag <b>-g</b> if you want to install a package in the global context which you can use anywhere across your machine


Here’s a breakdown of the differences between:
npm install &lt;package-name&gt;
npm install &lt;package-name&gt; --save
npm install &lt;package-name&gt; --save-dev

<b>1) npm install &lt;package-name&gt;</b>
This is the most basic form of the <b>npm install</b> command. It installs a package and adds it to your <b>node_modules</b> directory.

Behavior:
By default, as of <b>npm version 5</b> and later, running <b>npm install &lt;package-name&gt;</b> automatically saves the package to the <b>dependencies</b> section of your <b>package.json</b> file.
The package will be installed in the node_modules folder of your project.

<b>2) npm install &lt;package-name&gt; --save</b>
Before <b>npm version 5</b>, you needed to explicitly use the <b>--save</b> flag to add the package to the <b>dependencies</b> section of your <b>package.json</b>. However, <b>in npm version 5 and later</b>, this behavior became the default, so you don't have to use <b>--save</b> anymore.

<b>3) npm install &lt;package-name&gt; --save-dev</b>
The <b>--save-dev</b> flag tells npm that the package is only required during the development of your project, not in production. These packages are typically tools for development (like testing libraries, build tools, or compilers) and aren't needed when running the app in a production environment.

Behavior:
-> The package is installed and saved under the <b>devDependencies</b> section in your <b>package.json</b>.
-> This is useful for tools like testing frameworks, bundlers, and other development tools that are not required in production.

<b>--save-dev</b> installs and adds the entry to the <b>package.json</b> file devDependencies
<b>--no-sav</b>e installs but does not add the entry to the package.json file dependencies
<b>--save-optional</b> installs and adds the entry to the package.json file optionalDependencies
<b>--no-optional</b> will prevent optional dependencies from being installed
`,
          code1: ``
        },
        {
          text1: `NPX stands for <b>Node Package eXecute</b>. It is simply an NPM(Node Package Manager) package runner. It allows developers to execute any Javascript Package available on the NPM registry without even installing it. NPX is installed automatically with NPM version 5.2.0 and above.

NPX is a utility that complements the experience of using packages from the npm registry. 
Since npm version 5.2.0 npx is pre-bundled with npm. So it's pretty much a standard nowadays.
npx is also a CLI tool whose purpose is to make it easy to install and manage dependencies hosted in the npm registry.

It's now very easy to run any sort of Node.js based executable that you would normally install via npm.
You can run the following command to see if it is already installed for your current npm version:

$ which npx
If it's not, you can install it like this:

$ npm install -g npx
Once you make sure you have it installed, let's see a few of the use cases that make npx extremely helpful.`,
          code1: ``
        },
        {
          text1: `<b> NVM</b>
                    <b>NVM</b> stands for <b>Node Version Manager</b> and is a command-line utility that allows developers to easily install, switch between, and manage multiple versions of <b>Node.js</b> on their system, which is particularly useful when working on projects with different Node.js version requirements. 
                    
                    nvm stands for <b>Node Version Manager</b>, a command-line utility that allows you to install and manage multiple versions of Node.js on the same system. It is particularly useful for developers who work on multiple projects that may require different versions of Node.js.
                    
                    <b>Common Commands in nvm</b>:
<b>1) Install a Specific Version of Node.js</b>: To install a specific version of Node.js, use:
nvm install <version>
Example:
nvm install 16.13.0

<b>2) List Installed Node.js Versions</b>: To view all the versions of Node.js installed via nvm:
nvm ls

<b>3) Use a Specific Version of Node.js</b>: To switch to a particular version of Node.js that you’ve installed:
nvm use <version>
Example:
nvm use 14.17.6

<b>4) Set Default Node.js Version</b>: To set a default Node.js version to be used whenever a new terminal session starts:
nvm alias default <version>
Example:
nvm alias default 16.13.0

<b>5) Uninstall a Version of Node.js</b>: To uninstall a specific version of Node.js:
nvm uninstall <version>
Example:
nvm uninstall 14.17.6

<b>6) Install Latest Node.js (LTS)</b>: To install the latest LTS (Long Term Support) version of Node.js:
nvm install --lts

<b>7) Check the Current Version of Node.js</b>: To check the current version of Node.js you're using:
nvm current
`,
          code1: ``
        },
      ]
    },
    {
      id: 1,
      title: "Events",
      note: [
        {
          text1: ``,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "Callbacks",
      note: [
        {
          text1: ``,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "Formidable Module",
      note: [
        {
          text1: ``,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "Nodemailer (Email)",
      note: [
        {
          text1: ``,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "CORS (Cross-Origin Resource Sharing)",
      note: [
        {
          text1: `CORS stands for <b>Cross-Origin Resource Sharing</b>. It is a security mechanism that allows or restricts web applications running at one origin (domain) from making requests for resources hosted on a different origin (domain). CORS is implemented by web browsers to prevent potentially malicious behavior (like cross-site request forgery or data theft) when your website or web application makes requests to a server that is hosted on a different domain.
                    
                    CORS is a security feature created to selectively relax the SOP restrictions and enable controlled access to resources from different domains. CORS rules allow domains to specify which domains can request information from them by adding specific HTTP headers in the response.
                   
                    <b>CORS Headers</b>
There are several important CORS-related headers:

<b>Access-Control-Allow-Origin</b>: Specifies which origins are allowed to access the resource.
Example: Access-Control-Allow-Origin: https://example.com or Access-Control-Allow-Origin: * (which allows all origins).
<b>Access-Control-Allow-Credentials</b>: Indicates whether or not the response to the request can expose cookies or authorization headers.
Example: Access-Control-Allow-Credentials: true.
<b>Access-Control-Allow-Methods</b>: Specifies which HTTP methods (GET, POST, PUT, DELETE, etc.) are allowed when accessing the resource.
Example: Access-Control-Allow-Methods: GET, POST, PUT.
<b>Access-Control-Allow-Headers</b>: Specifies which headers can be included in the actual request.
Example: Access-Control-Allow-Headers: Content-Type, X-Custom-Header.
<b>Access-Control-Expose-Headers</b>: Specifies which headers are safe to expose to the browser.
Example: Access-Control-Expose-Headers: Content-Length.
<b>Access-Control-Max-Age</b>: Specifies how long the results of a preflight request can be cached by the browser.

                    There are several HTTP headers related to CORS, but we are interested in the two related to the commonly seen vulnerabilities — <b>**Access-Control-Allow-Origin**</b> and <b>**Access-Control-Allow-Credentials**</b>.
               
                    I) <b>Access-Control-Allow-Origin</b>: This header specifies the allowed domains to read the response contents. The value can be either a wildcard character <b>**(*)**</b>, which indicates all domains are allowed, or a comma-separated list of domains.

#All domain are allowed
Access-Control-Allow-Origin: <b>*</b>   

#comma-separated list of domains
Access-Control-Allow-Origin: <b>example.com, metrics.com</b>    
                

II) <b>Access-Control-Allow-Credentials</b>: This header determines whether the domain allows for passing credentials — such as cookies or authorization headers in the cross-origin requests.

The value of the header is either True or False. If the header is set to <b>true</b> the domain allows sending credentials. If it is set to <b>false</b> or not included in the response, then it is not allowed.

#allow passing credenitals in the requests
Access-Control-Allow-Credentials: true

#Disallow passing in the requests
Access-Control-Allow-Credentials: false

<b>benefits of CORS</b>
<b>1. Enables Cross-Domain Resource Sharing</b>
<b>Benefit</b>: CORS allows resources (APIs, images, data, etc.) to be shared between different origins. This is crucial in modern web applications where data often needs to be fetched from multiple domains.
<b>Example</b>: A front-end application hosted at https://frontend.com can request data from a backend API hosted at https://api.<b>example</b>.com.

<b>2. Improved Security</b>
<b>Benefit</b>: CORS provides a security layer by ensuring that only authorized domains (origins) can access a server's resources. It does this by adding specific headers that indicate which origins are allowed to make requests, preventing unauthorized access to sensitive resources.
<b>Example</b>: A server can restrict access to its resources so that only requests coming from trusted domains, such as https://mytrusteddomain.com, are allowed.

<b>3. Prevents Cross-Site Request Forgery (CSRF)</b>
<b>Benefit</b>: CORS helps mitigate attacks like <b>Cross-Site Request Forgery (CSRF)</b>. By enforcing restrictions on which domains can access a resource, CORS prevents malicious websites from making unauthorized requests on behalf of users, particularly when sensitive data is involved (like submitting a form or modifying user settings).
<b>Example</b>: Without CORS, an attacker could create a malicious site that makes requests to your server on behalf of a user (using their credentials). CORS prevents this by ensuring that only specific trusted origins are allowed.

<b>4) Reduces the Risk of Data Theft </b>: Attackers can use CORS vulnerabilities to steal sensitive data from applications like API keys, SSH keys, Personal identifiable information (PII), or users’ credentials.
<b>Benefit</b>: By restricting cross-origin requests, CORS reduces the risk of data theft or unauthorized access to sensitive data on a server. This is especially important for APIs handling private user data or other sensitive information.
<b>Example</b>: A social media platform can ensure that only specific websites (such as <b>https://app.mysocialapp.com</b>) can access the user's profile information, preventing malicious sites from scraping data.

<b>5) Cross-Site Scripting (XSS)</b>: Attackers can use CORS vulnerabilities to perform XSS attacks by injecting malicious scripts into web pages to steal session tokens or perform unauthorized actions on behalf of the user.
<b>Remote Code Execution</b> in some cases (StackStorm case)
                    `,
          code1: ``
        },
        {
          text1: `<b>Same-Origin Policy (SOP)</b>
                    All web browsers implement a security model known as the <b>Same-Origin Policy (SOP)</b>. It restricts domains from accessing and retrieving data from other domains' resources.
                    The SOP policy helps protect users from malicious scripts that could access their sensitive data or perform unauthorized actions on their behalf.
                    For example, if <b>**business.com**</b> tries to make an HTTP request to <b>**metrics.com**</b>, the browser, by default, will block the request because it comes from a different domain.

As much as the SOP sounds like a proper protection policy, it doesn't scale well in today's technologies that depend on each other for operation. For example, it presents challenges to APIs and microservices which have legitimate use cases for accessing and sharing information between domains.

Because of cases like this, there was a need for a new security mechanism that would allow for cross-domain interactions. It's known as Cross-Origin Resource Sharing (CORS).`,
          code1: ``
        },
        {
          text1: `CORS is an HTTP header-based system that allows a server to specify any other origins (domain, scheme, or port) from which a browser should enable resources to be loaded other than its own.
                    <b>Example of CORS with Credentials and Custom Headers:</b>`,
          code1: `const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// CORS configuration with credentials and custom headers
app.use(cors({
  origin: 'http://your-frontend-app.com',  // Allow only specific origin
  methods: ['GET', 'POST'],  // Allow only specific HTTP methods
  allowedHeaders: ['Content-Type', 'Authorization'],  // Allow specific headers
  credentials: true  // Allow credentials (cookies, HTTP authentication)
}));

// Example API route
app.get('/data', (req, res) => {
  res.json({ message: 'Hello from the CORS-enabled server with credentials!' });
});

// Start the server
app.listen(port, () => {
  console.log(\`Server running on http://localhost:\${port}\`);
});
`
        },
        {
          text1: ``,
          code1: ``
        },
      ]
    },
    {
      id: 1,
      title: "Promises",
      note: [
        {
          text1: ``,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "Async/Await",
      note: [
        {
          text1: ``,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "What is a Buffer",
      note: [
        {
          text1: `Think of a Buffer as a <b>temporary physical memory space</b> (usually a small chunk of RAM) used to hold data while it’s being moved from one place to another.

          A Buffer is a temporary storage area used to hold <b>binary data</b> (not strings, not JSON).
          Buffer is a raw memory allocation used to handle binary data in Node.js, especially in streams and I/O operations.

          Buffer is a way to store and manipulate binary data in Node.js. Binary data refers to data that consists of binary values, as opposed to text data, which consists of characters and symbols. 

          Buffers provide a flexible and efficient way to store and manipulate binary data in Node.js. Whether you’re working with images, audio, video, or raw data, you’ll find that Buffers are a powerful tool that can help you build high-performance and scalable applications.

          Buffers are similar to arrays of integers but are fixed-length and correspond to raw memory allocations outside the V8 JavaScript engine.

          Buffer in Node.js is a built-in object used to handle and <b>manipulate raw binary data</b>, especially when working with streams, files, or network operations.
• Represents raw memory allocation for binary data
• Used in low-level operations like file systems and networking
• Provides methods for reading and writing binary data

        <b>Key Characteristics</b>
    <b>Fixed Size</b>: Once you create a buffer, you cannot change its length.
    <b>Raw Memory</b>: It stores data outside the V8 JavaScript engine's heap, making it very efficient for heavy I/O tasks.
    <b>Binary-First</b>: It represents data as a sequence of integers, where each integer represents a byte (0–255).
    
    <b>Buffer.alloc(size)</b>	Creates a "clean" buffer filled with zeros. Safe but slightly slower.
<b>Buffer.allocUnsafe(size)</b>	Fast, but contains "old" data from memory. Must be overwritten immediately.
<b>Buffer.from(data)</b>	Converts an existing string, array, or object into a buffer.

🏃 <b>Why do we need them?</b>
In a typical web application, data doesn't arrive all at once. It arrives in chunks (streams).
    <b>The Bucket Analogy</b>: Imagine you are filling a pool with a garden hose. You can't teleport the water instantly. The "bucket" you use to carry water from the hose to the pool is the Buffer. It holds the data until there's enough to process or move to its final destination.

    <b>Why Buffer is needed?</b>
Imagine reading a large file:
You cannot load entire file into memory (bad performance ❌)
Instead, Node reads chunks of data
Each chunk is stored in a Buffer
    
    <b>Common Scenarios</b>:
    <b>Reading Files</b>: When you use fs.readFile, the data returned is often a Buffer.
    <b>Network Requests</b>: Data coming over a socket arrives in pieces that need to be "buffered."
    <b>Image Processing</b>: Manipulating pixels requires direct access to binary bits.
    
    Node.js uses buffers when working with:
->     Files (read/write)
-> Network data (HTTP, TCP)
-> Streams

Where Buffers are used
-> File system (fs)
-> Streams (readable, writable)
-> HTTP requests/responses
-> Image/video processing
-> Crypto operations

Because JavaScript (in browsers) works mainly with strings, Node.js introduced Buffer to handle low-level binary data efficiently.
<b>🔹 1. How JavaScript (in browsers) works</b>
In the browser, JavaScript mainly deals with:
Strings
Objects (JSON)
DOM elements

Example:
let text = "Hello World";
👉 Even if you load data (like from an API), it’s usually:
JSON → converted to object
Text → string
So browser JS is high-level:
You don’t directly deal with raw memory or binary bytes.

<b>🔹 2. What is “binary data”?</b>
Binary data = raw bytes (0s and 1s)

Examples:
Image (JPG, PNG)
Video
Audio
File content
Network packets

Example of binary:
01001000 01100101 01101100 01101100 01101111
👉 This is NOT a string yet.

<b>Browser JavaScript mainly works with strings and high-level data, but Node.js deals with low-level operations like files and network data, which are binary. So Node.js introduced Buffer to efficiently handle raw binary data without converting it into strings.</b>
`,
          code1: `// Create a buffer from a string
const buf = Buffer.from('Hello');

console.log(buf); 
// Output: <Buffer 48 65 6c 6c 6f> (These are Hexadecimal values)

console.log(buf.toString()); 
// Output: 'Hello'

console.log(buf[0]); 
// Output: 72 (The character 'H' in decimal/ASCII)
// 



// -------- 🔹 How to create a Buffer? ------------
// 1. Allocate buffer with size
const buf1 = Buffer.alloc(10);

// 2. From string
const buf2 = Buffer.from("Hello");

// 3. From array
const buf3 = Buffer.from([65, 66, 67]);

// ----------- 🔹 Example ------------
const buffer = Buffer.from("Anand");

console.log(buffer); 
// <Buffer 41 6e 61 6e 64>

console.log(buffer.toString()); 
// Anand
👉 Internally stored as hex values (binary representation)

// ---------- 🔹 Important Buffer Methods ----------
1. Convert to string
buffer.toString();

2. Write data
buffer.write("Hi");

3. Length
buffer.length;

4. Copy buffer
buffer.copy(targetBuffer);


// ---------🔹 Real-time Example (File Read) ---------
const fs = require('fs');

fs.readFile('test.txt', (err, data) => {
  console.log(data);          // Buffer
  console.log(data.toString()); // Actual content
});

👉 data is always a Buffer, not string.`
        }
      ]
    },
    {
      id: 1,
      title: "Streams",
      note: [
        {
          text1: `Streams read/write data in chunks, libuv performs the actual I/O (via thread pool or OS async), and the event loop processes the callbacks and emits stream events to JavaScript.`,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "Cluster & Worker Threads for Performance",
      note: [
        {
          definition: `Cluster scales HTTP replicas across CPU cores. Worker threads move CPU-intensive JavaScript off the event-loop thread. Queues move expensive or unreliable work outside the request lifetime.`,
          interview: `If one checkout request performs report generation and blocks every API request, separate it. Return 202 after validating and enqueueing the report, run it in a worker or queue consumer, store report status, and let polling or WebSocket/SSE notify completion.`,
          text1: `<b>Real-time example: checkout</b>
          <br/>• Validate and create the order synchronously
          <br/>• Enqueue invoice and email jobs
          <br/>• Commit outbox event with the order
          <br/>• Consumer generates and uploads the invoice
          <br/>• Consumer updates the order and notifies the browser
          <br/><br/>This keeps the checkout under a predictable timeout and prevents one report generation failure from blocking the main HTTP server.`,
          code1: `// --------------- Ex1 : checkout returns quickly ----------------
app.post("/api/v1/orders", async (req, res, next) => {
  try {
    const order = await orderService.create(req.user.tenantId, req.validatedBody);

    await outboxRepository.add(order.session, {
      type: "order.created",
      payload: { tenantId: req.user.tenantId, orderId: order.id }
    });

    await order.session.commitTransaction();
    res.status(202).json({
      orderId: order.id,
      status: "accepted",
      statusUrl: \`/api/v1/orders/\${order.id}\`
    });
  } catch (error) {
    next(error);
  }
});

// --------------- Ex2 : worker reads one job at a time ----------------
const worker = new Worker("./invoice.worker.js");
worker.on("message", ({ type, payload }) => {
  if (type === "completed") metrics.invoiceCompleted(payload.durationMs);
});`
        }
      ]
    },
    {
      id: 1,
      section: "Express.js & API Development",
      title: "Express js",
      note: [
        {
          text1: `Express.js is a minimal and flexible Node.js web application framework that provides a list of features for building web and mobile applications easily. It simplifies the development of server-side applications by offering an easy-to-use API for routing, middleware, and HTTP utilities.
                    
->                     Built on Node.js for fast and scalable server-side development.
-> Simplifies routing and middleware handling for web applications.
-> Supports building REST APIs, real-time applications, and single-page applications.
-> Provides a lightweight structure for flexible and efficient server-side development.

npm install express --save
`,
          code1: `// Import Express
const express = require('express');
const app = express();

// Define a route
app.get('/', (req, res) => {
    res.send('Welcome to the Express.js Tutorial');
});

// Start the server
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});`
        }
      ]
    },
    {
      id: 1,
      title: "Middleware",
      note: [
        {
          text1: `<a href="https://expressjs.com/en/guide/using-middleware.html" target="_blank">using-middleware.</a>
          In Express.js, middleware refers to functions that have access to the <b>request</b> object (<b>req</b>), the <b>response</b> object (<b>res</b>), and the <b>next</b> function in the application's request-response cycle. These functions are executed sequentially and can perform various tasks before the request reaches its final route handler or before a response is sent back to the client. 
                    
                    Middleware in Express refers to functions that process requests before reaching the route handlers. These functions can modify the request and response objects, end the request-response cycle, or call the next middleware function. Middleware functions are executed in the order they are defined. They can perform tasks like authentication, logging, or error handling. Middleware helps separate concerns and manage complex routes efficiently.
                    
                    Middleware in Express are functions that sit between the request and response cycle. They can modify <b>req</b> and <b>res</b>, execute code, end the request-response cycle, or call <b>next()</b> to pass control to the next middleware. They are executed in the order they are defined.
                    
->                     Middleware functions usually have 3 standard params req, res, and next. The first two are objects, the last is a function that will call the next middleware function, if there is one.
-> Usually there is a middleware chain, meaning a chain of functions that are called one after the other, with the last function sending the response back to the browser. So we get the request from the browser, make any modifications and data additions, and then send a response back.
-> You must call next() (unless it’s the last function in the chain) or the request will just hang and eventually timeout. In the browser this will manifest as a really long spinner before a message of “connection timed out” or similar.
-> Any changes you make to req or res will be available in the next middleware function.
-> req and res are unique for each request. Meaning that a user from USA result in a different req object than a user from a European country.

<b>next()</b>: This function is called to pass control to the next middleware in the stack if the current one doesn't end the request-response cycle.
`,
          code1: `const express = require("express");
const app = express();

// Custom middleware for logging
app.use((req, res, next) => {
  console.log(\`\${req.method} \${req.url}\`);
  next(); // pass control to next middleware/route
});

// Route
app.get("/", (req, res) => {
  res.send("Hello Middleware!");
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something went wrong!");
});

app.listen(3000, () => console.log("Server running on port 3000"));
`
        }
      ]
    },
    {
      id: 1,
      title: "next()",
      note: [
        {
          text1: `<b>Middleware Chain Control</b>: The next() function is the third argument passed to Express middleware functions (after req and res). When invoked, it passes control to the next middleware function in the application's request-response cycle. This allows for a sequence of operations to be performed on a request before a response is sent.
<b>Preventing Request Hanging</b>: If a middleware function does not end the request-response cycle (e.g., by sending a response with <b>res.send()</b> or <b>res.json())</b>, it must call <b>next()</b> to ensure the request continues to be processed by subsequent middleware or route handlers. Failure to call next() will leave the request hanging, leading to a timeout for the client. 
<b>Error Handling</b>: next() can also be used to pass errors to Express's error-handling middleware. When <b>next(err)</b> is called with an error object, Express will bypass regular middleware and route handlers and instead invoke error-handling middleware specifically designed to manage and respond to errors.
<b>Skipping Middleware/Routes</b>: While less common, <b>next('route')</b> can be used within a route handler to skip the remaining middleware functions in the current route and move control to the next route handler that matches the request. 

<b>What is next()?</b>
next() is a function that Express provides to <b>move control</b> from one middleware function to the <b>next middleware or route handler</b> in the stack.
If you don’t call next() <b>and don’t send a response</b>, the request will just hang forever.

<b>Think of it like a relay race</b> 🏃‍♂️🏃‍♀️
Each <b>middleware</b> is a runner with a baton (the request).
To continue the race, the runner must <b>pass the baton</b> → next().
If a runner keeps the baton and doesn’t finish the race (<b>res.send()</b>), the race never ends.

<b>🔹 When you DO need next()</b>
You must call <b>next()</b> if your middleware:
Does some work (like logging, authentication, validation, etc.)
<b>Doesn't send a response</b> itself
Needs to <b>pass control</b> to the next middleware or route handler

app.use((req, res, next) => {
  console.log("Logging request:", req.method, req.url);
  next(); // ✅ continue to next route
});


<b>When you DON’T need next()</b>
You don't call <b>next()</b> if:
Your handler/middleware <b>already sent a response</b> with res.send, res.json, or res.end.
You intentionally want to <b>end the request here</b>.

app.get("/", (req, res) => {
  res.send("Hello World!"); // ✅ no need for next()
});

<b>Middleware (app.use / extra functions)</b> → usually needs <b>next()</b>.
<b>Final route handlers (app.get/post/etc.)</b> → usually end with <b>res.send(...)</b> → no next().
<b>Error-handling middleware</b> uses <b>next(err)</b> (special case).
`,
          code1: `// ------- Example 1 – Logging middleware
                    app.use((req, res, next) => {
  console.log('Logging:', req.method, req.url);
  next(); // pass to the next handler
});

app.get("/", (req, res) => {
  res.send("Home page");
});

// Output when visiting /:
Logging: GET /


// ------- Example 2 – Without next()
app.use((req, res, next) => {
  console.log('Logging:', req.method, req.url);
  // forgot next() and no res.send()
});
// Visiting /:
// Console: Logging: GET /
// Browser: hangs forever (because no response + no next).


// --------- Example 3 – Conditional next()
app.use((req, res, next) => {
  if (req.query.admin === "true") {
    next(); // allow request to continue
  } else {
    res.status(403).send("Forbidden: Not an admin");
  }
});

app.get("/", (req, res) => {
  res.send("Welcome, Admin!");
});

    // / → Forbidden unless you hit / ?admin=true.
    // Shows how middleware can decide whether to pass control or stop.


                    `
        }
      ]
    },
    {
      id: 1,
      title: "Application-level middleware",
      note: [
        {
          text1: `Application-level middleware is bound to the entire Express application using app.use() or app.METHOD(). 
          Bind application-level middleware to an instance of the app object by using the app.use() and app.METHOD() functions, where METHOD is the HTTP method of the request that the middleware function handles (such as GET, PUT, or POST) in lowercase.

This example shows a middleware function with no mount path. The function is executed every time the app receives a request.

This type of middleware is commonly used for tasks like logging, body parsing, authentication checks, or setting headers for every incoming request.

<b>app.use() → Middleware</b>
app.use() is used to <b>register middleware functions.</b>
Middleware runs <b>before your route handlers.</b>

It can:
Run for <b>all requests</b> (no path given).
Or run only for a <b>specific path.</b>
`,
          code1: `// Application-level middleware 
          // The function is executed every time the app receives a request.
          const express = require('express')
const app = express()

app.use((req, res, next) => {
  console.log('Time:', Date.now())
  next()
})


// This example shows a middleware function mounted on the /user/:id path. The function is executed for any type of HTTP request on the /user/:id path.

app.use('/user/:id', (req, res, next) => {
  console.log('Request Type:', req.method)
  next()
})
`
        }
      ]
    },
    {
      id: 1,
      title: "Router-level Middleware",
      note: [
        {
          text1: `Router-level middleware is applied to a specific router instance using router.use() or router.METHOD(). It only applies to routes defined within that particular router, making it perfect for modular applications where middleware is only relevant to specific groups of routes.

This type of middleware is often used to group related routes (e.g., all routes related to authentication or user management) and apply middleware logic to them.

Router-level middleware works in the same way as application-level middleware, except it is bound to an instance of <b>express.Router().</b>

const router = express.Router()

Load router-level middleware by using the <b>router.use()</b> and <b>router.METHOD()</b> functions.`,
          code1: `//The following example code replicates the middleware system that is shown above for application-level middleware, by using router-level middleware:
          
          const express = require('express')
const app = express()
const router = express.Router()

// a middleware function with no mount path. This code is executed for every request to the router
router.use((req, res, next) => {
  console.log('Time:', Date.now())
  next()
})

// a middleware sub-stack shows request info for any type of HTTP request to the /user/:id path
router.use('/user/:id', (req, res, next) => {
  console.log('Request URL:', req.originalUrl)
  next()
}, (req, res, next) => {
  console.log('Request Type:', req.method)
  next()
})

// a middleware sub-stack that handles GET requests to the /user/:id path
router.get('/user/:id', (req, res, next) => {
  // if the user ID is 0, skip to the next router
  if (req.params.id === '0') next('route')
  // otherwise pass control to the next middleware function in this stack
  else next()
}, (req, res, next) => {
  // render a regular page
  res.render('regular')
})

// handler for the /user/:id path, which renders a special page
router.get('/user/:id', (req, res, next) => {
  console.log(req.params.id)
  res.render('special')
})

// mount the router on the app
app.use('/', router)
`
        }
      ]
    },
    {
      id: 1,
      title: "Error-handling Middleware",
      note: [
        {
          text1: `Error-handling middleware always takes four arguments. You must provide four arguments to identify it as an error-handling middleware function. Even if you don’t need to use the <b>next</b> object, you must specify it to maintain the signature. Otherwise, the <b>next</b> object will be interpreted as regular middleware and will fail to handle errors.`,
          code1: `//Define error-handling middleware functions in the same way as other middleware functions, except with four arguments instead of three, specifically with the signature (err, req, res, next):

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})`
        }
      ]
    },
    {
      id: 1,
      title: "Built-in Middleware",
      note: [
        {
          text1: `Express provides built-in middleware to help with common tasks, like serving static files or parsing data.

For example, express.static() serves files like images, and express.json() helps parse incoming JSON data.

Express has the following built-in middleware functions:
<b>express.static</b> serves static assets such as HTML files, images, and so on.
<b>express.json</b> parses incoming requests with JSON payloads. NOTE: Available with Express 4.16.0+
<b>express.urlencoded</b> parses incoming requests with URL-encoded payloads. NOTE: Available with Express 4.16.0+`,
          code1: `app.use(express.static('public')); // Serves static files from the "public" folder
app.use(express.json()); // Parses JSON payloads in incoming requests`
        }
      ]
    },
    {
      id: 1,
      title: "Third-party Middleware",
      note: [
        {
          text1: `Third-party middleware is developed by external developers and packaged as npm modules. These middleware packages add additional functionality to your application, such as request logging, security features, or data validation.

For example, the morgan middleware logs HTTP requests, and body-parser helps parse incoming request bodies for easier handling of form data.
Use third-party middleware to add functionality to Express apps.
Install the Node.js module for the required functionality, then load it in your app at the application level or at the router level.
The following example illustrates installing and loading the cookie-parsing middleware function <b>cookie-parser</b>.

npm install cookie-parser
`,
          code1: `const express = require('express')
const app = express()
const cookieParser = require('cookie-parser')

// load the cookie-parsing middleware
app.use(cookieParser())
`
        }
      ]
    },
    {
      id: 1,
      title: "Logging",
      note: [
        {
          text1: `Logging in Node.js refers to the practice of recording information about an application's runtime behavior, events, and errors. This information is typically stored in files or sent to a centralized logging system for analysis and monitoring.
          
          <b>Why Logging is Useful?</b>
<b>Debugging</b> → Helps you find problems when something goes wrong.
<b>Monitoring</b> → Know which endpoints are being used most.
<b>Error Tracking</b> → See what errors are happening and w

<b>Without logger</b> → you get the response, but you don’t know what’s happening in between.
<b>With logger</b> → every request path is logged, so you can monitor activity, debug issues, or track usage.
          `,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "JWT & bcrypt",
      note: [
        {
          text1: `<b>JWT</b>
                    A <b>JSON Web Token</b>, or JWT, is an open standard for securely creating and sending data between two parties, usually a client and a server.
                    
                    JSON Web Token (JWT) is a compact, URL-safe token used to represent claims between two parties. It works by encoding a JSON object into a string, which is then signed using a cryptographic algorithm to ensure its integrity and authenticity.

                    <b>JWT (JSON Web Token)</b> is a compact and self-contained way to represent information between two parties in a secure manner. It's commonly used for <b>authentication</b> and <b>authorization</b> in modern web applications and APIs. JWT allows for transmitting data as a JSON object, and it can be verified and trusted because it is digitally signed.
                    
                    "JWTs are typically used to represent user identities and ensure secure communication between a client (such as a web or mobile app) and a server. They allow the server to verify the identity of a user, determine whether they are authorized to access a resource, and maintain a stateless authentication mechanism."

                    JWTs are usually used to manage user sessions on a website. While they're an important part of the token based authentication process, JWTs themselves are used for <b>authorization</b>, not <b>authentication</b>.
                    
                    When you sign in to a site with a username and password, or with a third party method like Google, you're proving who you are with those sensitive details or access. This process is called <b>authentication</b>.

Once you're signed in, the site's server sends back a JWT that allows you access to things like your settings page, shopping cart, and so on. This process is called <b>authorization</b>.

JWTs are just bits of encoded JSON data with a cryptographic signature at the end.
Here's an example of a JWT:
<span style="color:red">eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9</span> .eyJzdWIiOiIxMjM0NTY3ODkwI iwibmFtZSI6IlF1aW5jeSBMYXJzb24iLCJ pYXQiOjE1MTYyMzkwMjJ9. <span style="color:#09ca9a">WcPGXClpKD7Bc1C0CCDA1060E2GGlTfamrd8-W0ghBE</span>
Each JWT is made up of three segments, each separated by a dot (.). These three segments are the <b>header</b>, <b>payload</b>, and <b>signature.</b>  
If you copy and paste that JWT into the <a target="_blank" href="https://jwt.io/">JWT.io Debugger</a>, you can see the decoded versions of those three segments. 

A JSON Web Token (JWT) consists of three parts: the <b>header</b>, the <b>payload</b>, and the <b>signature</b>. The header contains metadata about the token and the algorithm used for signing, the payload holds the claims, and the signature ensures the token's integrity.

<b>Header Segment</b>
The header segment of a JWT contains information about the algorithm and token type.

Here's the header segment of the example JWT token above:
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
The header segment is base 64 URL encoded, and decodes to the following JSON object:
{
  "alg": "HS256",
  "typ": "JWT"
}
<b>alg</b> is the type of algorithm used in the last segment, the cryptographic signature. In this case, the HMAC SHA256 algorithm is used, though RSA is also common.
<b>typ</b> is the type of token the segmented string is, which in this case is JWT.
<b>What is the purpose of the header in a JWT?</b>
The purpose of the header in a JWT is to contain metadata about the token, including the type of token and the signing algorithm used. This information is crucial for verifying the token's integrity and ensuring it hasn't been tampered with.

<b>Payload Segment</b>
The payload segment of a JWT contains registered claims or identifying information, usually for a user.
Here's the payload segment of the example JWT token above:
eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IlF1aW5jeSBMYXJzb24iLCJpYXQiOjE1MTYyMzkwMjJ9
The payload segment is also base 64 URL encoded, and decodes to the following JSON object:
{
  "sub": "1234567890",
  "name": "Quincy Larson",
  "iat": 1516239022
}
Since JWTs are usually used as part of the authentication method for sites, the payload segment usually contains identifying information for a user. These claims fall into three categories: registered, public, and private.
Registered claims are a set of predefined claims defined here that are optional, but recommended when using JWTs.
Public clams are optional claims, usually from the IANA JSON Web Token Registry.

Private claims are optional, and are any claims that don't fall under the registered or public claims categories.
<b>iat</b> is the <b>issued at</b> date for the token, and is a registered claim.

<b>Signature Segment</b>
The signature segment of a JWT contains the cryptographic signature of the token.
Here's the signature segment of the example JWT token above:

WcPGXClpKD7Bc1C0CCDA1060E2GGlTfamrd8-W0ghBE
The signature segment is made up of the base 64 URL encoded header and payload segments, a secret (usually the contents of a key in a signing algorithm), and hashed using the algorithm defined in the header segment:

HMACSHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  your-256-bit-secret
)
The signature helps ensure that the data in the header and payload segments haven't been tampered with, and the JWT can be trusted.
However, it's important to note that the cryptographic signature at the end of the JWT is just for validation. It doesn't encrypt any data in the header or payload segments of the token. So you should never send sensitive information like a user's password in a JWT – everything in the header and payload can and should be public.`,
          code1: ``
        },
        {
          text1: `<b>How do you create a JWT in Node.js?</b>
                    To create a JWT in Node.js, you first need to install the jsonwebtoken library. Then, you can create a payload with the necessary claims and sign the token using a secret key and the sign method.

                    <b>1) Install Necessary Dependencies</b>
npm install jsonwebtoken

<b>2) Create the JWT Token </b>
When the user logs in, you can generate a JWT using the jwt.sign() method from the jsonwebtoken package.
  -> Normally, you'd validate the user credentials here
  const user = {
    id: 1,
    username: 'john_doe',
    role: 'admin',
  };

  The <b>jwt.sign()</b> method takes the following parameters:
<b>Payload</b>: The user's information that you want to store in the token (e.g., user ID, roles).
<b>Secret key</b>: A secret string used to sign the token, which ensures its authenticity and integrity.
<b>Options</b>: Optional parameters such as expiresIn to specify how long the token is valid.

const token = jwt.sign(
    { id: 1, username: 'john_doe', role: 'admin' }, // Payload
    'your-secret-key', // Secret key
    { expiresIn: '1h' } // Options (optional)
);

   payload contains the user's ID, username, and role. The token will expire in 1 hour <b>('1h')</b>.

   <b>3) Send the JWT to the Client</b>
res.json({ token });

<b>4) Verify the JWT on the Server (JWT Payload and Decoding)</b>
jwt.<span style="color:red">verify</span>(token, 'your-secret-key', (err, decoded) => {
  if (err) {
    return res.status(401).send('Unauthorized');
    OR
    return res.status(401).send('Token has expired or is invalid');
  }

  // Access the decoded data
  console.log(decoded.id);    // User's ID
  console.log(decoded.role);  // User's role (admin, user, etc.)

  res.json({ message: 'Access granted', user: decoded });
});

<b>5) Send the JWT with Subsequent Requests</b>
For any protected resources, the client will send the JWT in the Authorization header of subsequent requests. The format is usually Bearer <token>.
Example request (in JavaScript for a browser client):

fetch('http://localhost:3000/protected', {
  method: 'GET',
  headers: {
    'Authorization': \`Bearer \${token}\`,
  },
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.log('Error:', error));
                    `,
          code1: `const jsonServer = require('json-server');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();
const cors = require('cors');

// Use default middlewares (e.g. logger, static, CORS, etc.)
server.use(middlewares);
server.use(jsonServer.bodyParser);

// Apply general CORS for all routes
// CORS configuration with credentials and custom headers
server.use(cors({
    origin: 'http://localhost:3000',  // Allow only specific origin
    methods: ['GET', 'POST'],  // Allow only specific HTTP methods
    allowedHeaders: ['Content-Type', 'Authorization'],  // Allow specific headers
    credentials: true  // Allow credentials (cookies, HTTP authentication)
  }));

// Secret key for JWT
const SECRET_KEY = 'your_secret_key_here';  // Change this to a secure key in production

// Custom login route
server.post('/login', (req, res) => {
  const { username, password } = req.body;

  const db = router.db; // Access the in-memory db
  const users = db.get('users').value(); // Fetch the 'users' collection

  // Find user by username
  const user = users.find(user => user.username === username);
  
  if (user) {
    // Compare the password (you should have hashed passwords in your db)
    bcrypt.compare(password, user.password, (err, result) => {
      if (err || !result) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // Generate a JWT token
      const token = jwt.sign(
        { id: user.id, userDetails: user },  // Payload
        SECRET_KEY,                               // Secret key
        { expiresIn: '1h' }                      // Token expiration time
      );

      // Send the token as the response
      res.status(200).json({ token });
    });
  } else {
    // If user not found, send error
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

// Middleware to check the JWT token for protected routes
const authenticateJWT = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];  // Extract Bearer token
  if (!token) {
    return res.status(403).json({ message: 'Access denied, token missing' });
  }

  // Verify the token
  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;  // Attach the user info to the request
    next();
  });
};

// Protected route
server.post('/protected', authenticateJWT, (req, res) => {
  res.status(200).json({ message: 'This is protected data', user: req.user });
});

// Use the default router to handle other routes
server.use(router);

// Start the server on port 5000
server.listen(5000, () => {
  console.log('JSON Server is running on http://localhost:5000');
});











//////////////////////////////////
// ----------- Express ------------
const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const cors = require("cors");

const app = express();
app.use(express.json()); // for parsing JSON body
app.use(cors());

// In real apps → use DB (Mongo, PostgreSQL, etc.)
const users = [
  {
    id: 1,
    username: "anand",
    password: bcrypt.hashSync("password123", 8) // store hashed password
  }
];

// Secret key for JWT
const SECRET_KEY = "your_secret_key_here"; // keep secure in .env file

// 🔹 Login route
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Find user
  const user = users.find(u => u.username === username);
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // Compare password with hashed version
  const isPasswordValid = bcrypt.compareSync(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // Generate JWT token
  const token = jwt.sign(
    { id: user.id, username: user.username },
    SECRET_KEY,
    { expiresIn: "1h" }
  );

  res.json({ token });
});

// 🔹 Middleware to verify JWT
function authenticateJWT(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Expecting 'Bearer <token>'

  if (!token) {
    return res.status(403).json({ message: "Token missing" });
  }

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ message: "Invalid token" });
    }
    req.user = user; // attach decoded user info to request
    next();
  });
}

// 🔹 Protected route
app.get("/protected", authenticateJWT, (req, res) => {
  res.json({
    message: "This is protected data",
    user: req.user
  });
});

// Start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});

`
        },
        {
          text1: `What is <b>Bearer</b> in <b>Authorization</b> header?

When we send a JWT token to the server, we usually put it in the <b>HTTP Authorization header</b> like this:

Authorization: Bearer &lt;token&gt;

-> <b>Bearer</b> is a token type.
-> It tells the server: <i>"Hey, the value I’m sending after this keyword is a Bearer token (JWT)."</i>
-> This is part of the OAuth 2.0 standard
`,
          code1: ``
        },
        {
          text1: `<b>bcrypt</b>
                    <b>What is Hashing?</b>
Hashing involves converting a given key or string of characters into another value. This is typically represented by a shorter, fixed-length value or key that represents the original value and facilitates the retrieval.

<b>What is Password Hashing?</b>
Password Hashing is a process of converting an input password into a fixed-length string of characters, typically for the purpose of securely storing and transmitting the password.

Password hash functions are designed to be one-way functions. This means it should not be computationally possible to reverse the process and get the original input password from the hashed value.

For example, suppose we want to hash a password like <b>password123</b>. The password will be transformed into a fixed-length character string using a hash algorithm like bcrypt. And we'll get a hashed result once the hash function has processed our password.

The hashed output of <b>password123</b> using <b>bcrypt</b>, for instance, would look like this:
e234dsdom3k2kmdl3l43iwes9vjro44223m3n32kn5n2ksdo4

<b>What is bcrypt?</b>
Bcrypt is a cryptographic algorithm that hashes passwords and creates a fixed-length string (the hash) that represents the original password. Hashing is a one-way function, meaning that once a password is hashed, it cannot be easily reversed back to the original password. This makes bcrypt useful for securely storing passwords in databases.

bcrypt is a type of cryptographic algorithm used to securely store passwords. It scrambles a user's password into a unique code. This way, even if a thief takes the database, they won't be able to recover the original passwords readily.

<b>How bcrypt works</b>:
<b>Salting</b>: When you hash a password with bcrypt, it automatically generates a salt and combines it with the password.
To improve security, bcrypt incorporates a random number called a salt. This salt is unique to each password and is attached to it before hashing. The combined value (password + salt) is then passed to the hashing function.
<b>Hashing</b>: Bcrypt then hashes the salted password with the cryptographic algorithm, resulting in a hash that is hard to reverse.
 Bcrypt processes a user's password using a sophisticated mathematical function. This function converts the password to a fixed-length string of characters that appear random and meaningless. The hashed value is what is kept in the database, not the original password. Because the hashing function is one-way, reversing the hash will not produce the original password.
<b>Storing</b>: The resulting hash includes the salt and other information needed to verify the password (the cost factor and the salt itself). So, you don't need to store the original password; you store the hash and the salt.

<b>How bcrypt is used in practice</b>:
When a user logs in, the system compares the hash of the password they input with the stored hash in the database.
<b>Hash the password</b>: When a user registers, bcrypt hashes the password with a salt and stores the hash in the database.
<b>Verification</b>: When a user logs in, the system uses bcrypt to hash the password they provide and compares it to the stored hash in the database. Since bcrypt includes the salt in the hash, it can correctly compare the two without needing the original password.

<b>Benefits of bcrypt</b>:
<b>Security</b>: The salt and adaptive cost factor make bcrypt resistant to common attacks like rainbow table attacks and brute-force attacks.
<b>Automatic salting</b>: Bcrypt automatically handles salting, so you don’t need to worry about managing salts yourself.
<b>Slow and adaptive</b>: The ability to adjust the cost factor makes bcrypt resilient against increasing computational power, allowing you to make it slower as technology improves.

<b>1) bcrypt.hash()</b>: This function is used to generate a hash of a plaintext password. It takes the plaintext password and a salt factor (optional) as input parameters and returns the hashed password asynchronously.
<b>2) bcrypt.compare()</b>: This function is used to compare a plaintext password with its hashed counterpart. It takes the plaintext password and the hashed password as input parameters and returns a boolean value indicating whether the passwords match.


To begin, we require the bcrypt module in our Node.js application:
const bcrypt = require('bcrypt');

To ensure the strength of our password hashes, we determine the number of salt rounds. This value dictates the computational cost of hashing and, consequently, the level of security:
const saltRounds = 10; // Typically a value between 10 and 12

With our configuration established, we can generate a salt asynchronously using the <b>bcrypt.genSalt()</b> function. This salt will be unique for each password hash, enhancing security:
bcrypt.genSalt(saltRounds, (err, salt) => {
if (err) {
    // Handle error
    return;
}

// Salt generation successful, proceed to hash the password
});

Once the salt is generated, we combine it with the user's password to compute the hash using the <b>bcrypt.hash()</b> function. This results in a securely hashed password ready for storage:
const userPassword = 'user_password'; // Replace with the actual password
bcrypt.hash(userPassword, salt, (err, hash) => {
    if (err) {
        // Handle error
        return;
    }

// Hashing successful, 'hash' contains the hashed password
console.log('Hashed password:', hash);
});


<b>How to Verify Passwords</b>
To verify a password using bcrypt, use the <b>bcrypt.compare()</b> function. This function compares a plaintext password provided by the user during login with the hashed password stored in the database.`,
          code1: `// ---------- Hashing a password: -----------
const bcrypt = require('bcryptjs');
const password = 'mySuperSecretPassword';
// Hash the password
bcrypt.hash(password, 10, (err, hash) => {
  if (err) {
    console.error('Error hashing password:', err);
  } else {
    console.log('Hashed password:', hash);
  }
});
Here, 10 is the cost factor (higher values make the hashing process slower and more secure).



//------------- Verifying a password: ------------
const storedHash = '$2a$10$ZQF7xGr69lKmm12k5Iyz9uFsdhrDovw1A4KZGk5WoUoEZTIwLVOee'; // Example hash
const inputPassword = 'mySuperSecretPassword';

// Compare the password entered by the user with the stored hash
bcrypt.compare(inputPassword, storedHash, (err, result) => {
  if (err) {
    console.error('Error comparing password:', err);
  } else if (result) {
    console.log('Password matches!');
  } else {
    console.log('Password does not match!');
  }
});`
        },
        {
          text1: ``,
          code1: `// -------------  Frontend React ------------
                    import React, { useState } from &#39;react&#39;;
import axios from &#39;axios&#39;;

// Interface for the User object
interface User {
  username: string;
  password: string;
}

// Interface for the Protected data returned from API
interface ProtectedData {
  message: string;
  user: object; // You can replace \`object\` with a more specific type for user if needed
}

const App: React.FC = () =&gt; {
  // State hooks
  const [userLogins, setUserLogins] = useState&lt;User&gt;({ username: &#39;&#39;, password: &#39;&#39; });
  const [token, setToken] = useState&lt;string&gt;(&#39;&#39;); // JWT token
  const [protectedData, setProtectedData] = useState&lt;ProtectedData&gt;({ message: &#39;&#39;, user: {} });
  const [apiError, setApiError] = useState&lt;string&gt;(&#39;&#39;); // API error message

  // Handle login and store the token
  const handleLogin = async () =&gt; {
    const { username, password } = userLogins;
    try {
      const response = await axios.post(&#39;http://localhost:5000/login&#39;, { username, password });
      setToken(response.data.token); // Set token after successful login
      console.log(&#39;Token inside login function:&#39;, response.data.token);
      setApiError(&#39;&#39;); // Clear any previous error if login is successful
    } catch (error: any) {
      console.error(&#39;Login failed&#39;, error.response?.data?.message || error.message);
      setApiError(error.response?.data?.message || &#39;Login failed. Please try again.&#39;);
    }
  };

  // Handle input changes for login form
  const handleInput = (e: React.ChangeEvent&lt;HTMLInputElement&gt;) =&gt; {
    const { name, value } = e.target;
    setUserLogins({ ...userLogins, [name]: value });
  };

  // Fetch protected data using the token
  const fetchProtectedData = async () =&gt; {
    console.log(&#39;Using token for protected data:&#39;, token);

    if (!token) {
      console.error(&#39;Token is missing&#39;);
      return; // Prevent data fetch if token is missing
    }

    try {
      const response = await axios.post(&#39;http://localhost:5000/protected&#39;, {}, {
        headers: { Authorization: \`Bearer \${token}\` }, // Send token in the Authorization header
      });
      setProtectedData(response.data); // Set the fetched protected data
      console.log(&#39;Protected data fetched:&#39;, response.data);
    } catch (error: any) {
      console.error(&#39;Error fetching protected data:&#39;, error);
    }
  };

  return (
    &lt;div&gt;
      {apiError &amp;&amp; &lt;p style={{ color: &#39;red&#39; }}&gt;{apiError}&lt;/p&gt;} {/* Display API error message */}
      
      &lt;div&gt;
        &lt;input
          type=&quot;text&quot;
          placeholder=&quot;Username&quot;
          name=&quot;username&quot;
          value={userLogins.username}
          onChange={handleInput}
        /&gt;
        &lt;input
          type=&quot;password&quot;
          placeholder=&quot;Password&quot;
          name=&quot;password&quot;
          value={userLogins.password}
          onChange={handleInput}
        /&gt;
        &lt;button
          onClick={handleLogin}
          style={{
            background: Object.values(userLogins).every((x) =&gt; x === &#39;&#39;) ? &#39;grey&#39; : &#39;&#39;,
            cursor: Object.values(userLogins).every((x) =&gt; x === &#39;&#39;) ? &#39;not-allowed&#39; : &#39;pointer&#39;,
          }}
          disabled={Object.values(userLogins).every((x) =&gt; x === &#39;&#39;)} // Disable button if any field is empty
        &gt;
          Login
        &lt;/button&gt;
      &lt;/div&gt;

      {token &amp;&amp; (
        &lt;div&gt;
          &lt;button onClick={fetchProtectedData}&gt;Fetch Protected Data&lt;/button&gt;
          {protectedData &amp;&amp; &lt;div&gt;{protectedData.message}&lt;/div&gt;}
        &lt;/div&gt;
      )}
    &lt;/div&gt;
  );
};

export default App;



//------------- Backend node js ----------------

const jsonServer = require('json-server');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();
const cors = require('cors');

// Use default middlewares (e.g. logger, static, CORS, etc.)
server.use(middlewares);
server.use(jsonServer.bodyParser);

// Apply general CORS for all routes
server.use(cors());

// Secret key for JWT
const SECRET_KEY = 'your_secret_key_here';  // Change this to a secure key in production

// Custom login route
server.post('/login', (req, res) => {
  const { username, password } = req.body;

  const db = router.db; // Access the in-memory db
  const users = db.get('users').value(); // Fetch the 'users' collection

  // Find user by username
  const user = users.find(user => user.username === username);
  
  if (user) {
    // Compare the password (you should have hashed passwords in your db)
    bcrypt.compare(password, user.password, (err, result) => {
      if (err || !result) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // Generate a JWT token
      const token = jwt.sign(
        { id: user.id, username: user.username },  // Payload
        SECRET_KEY,                               // Secret key
        { expiresIn: '1h' }                      // Token expiration time
      );

      // Send the token as the response
      res.status(200).json({ token });
    });
  } else {
    // If user not found, send error
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

// Middleware to check the JWT token for protected routes
const authenticateJWT = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];  // Extract Bearer token
  if (!token) {
    return res.status(403).json({ message: 'Access denied, token missing' });
  }

  // Verify the token
  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;  // Attach the user info to the request
    next();
  });
};

// Protected route
server.post('/protected', authenticateJWT, (req, res) => {
  res.status(200).json({ message: 'This is protected data', user: req.user });
});

// Use the default router to handle other routes
server.use(router);

// Start the server on port 5000
server.listen(5000, () => {
  console.log('JSON Server is running on http://localhost:5000');
});

`
        },
        {
          text1: ``,
          code1: ``
        },
        {
          text1: ``,
          code1: ``
        },
      ]
    },
    {
      id: 1,
      title: "What is OAuth",
      note: [
        {
          text1: `<a href="../assets/pdfs/Oauth 2.0 Full Setup Guide (react + Node.pdf" target="_blank">Oauth 2.0 Full Setup Guide</a>
          <a href="https://github.com/anand-developer01/nodejs-programs/tree/main/Oauth" target="_blank">Github code</a>
          OAuth (Open Authorization) is an <b>authorization framework</b> that allows one application to access another application’s data <b>on behalf of a user, without sharing the user’s password.</b>

          At its core, OAuth 2.0 is an open-standard authorization framework. It is the industry standard for allowing a website or application to access resources (like your profile data, photos, or contacts) hosted by another service, without the user having to share their password.

          OAuth is an open-standard authorization protocol. It allows servers and services, which are not directly integrated, to provide authenticated access to their assets. OAuth uses tokens to share authorization data, without requiring applications to share actual logon credentials. This is known as secure, third-party, delegated authorization.

OAuth allows users to authorize one application to interact with another on their behalf, without giving away their password. Users can also specify exactly which permissions the application should have, which creates transparency and enhances security.

The OAuth framework gives application owners the ability to grant cross-domain access control. It manages authentication and authorization separately, which enables easier interoperability. It supports multiple use-cases, including server-to-server and application-to-server, and can be used in combination with other protocols for more complex user cases.
          
          When you click:
👉 “Login with Google”
Flow:
You don’t give your Google password to the app
You give permission to Google
Google sends a token to the app
The app uses that token to access your data (like email)

🎯 Key Idea
❌ No password sharing
✅ Uses tokens + permissions


<b>1. The 4 Main Roles</b>
To understand the flow, you must know the four "players" involved:
    <b>Resource Owner</b>: You (the user). You own the data.
    <b>Client</b>: The application wanting access (e.g., your Node.js app / React app).
    <b>Resource Server</b>: The API holding the data (e.g., Google Photos or a banking API).
    <b>Authorization Server</b>: The server that verifies your identity and issues the token. The system that authenticates user (Example: Google)

<b>2. The Logical Flow (Abstract)</b>
    <b>Authorization Request</b>: The Client asks the User for permission.
    <b>Authorization Grant</b>: The User says "Yes" (usually by clicking a "Grant Access" button).
    <b>Token Request</b>: The Client shows that "Yes" (the grant) to the Authorization Server.
    <b>Access Token</b>: The Authorization Server gives the Client an Access Token (often a JWT).
    <b>Resource Access</b>: The Client uses that token to talk to the Resource Server and get data.
    <b>Refresh Token</b> : An OAuth Refresh Token is a string that the OAuth client can use to get a new access token without the user's interaction.

<b>3. Why Use OAuth? (Interview Selling Points)</b>
    <b>Security (No Shared Passwords)</b>: The third-party app never sees the user's Google/Facebook password.
    <b>Granular Access (Scopes)</b>: You can grant access to "read-only" email without letting the app "send" emails.
    <b>Revocation</b>: If you lose trust in an app, you can revoke its specific token without having to change your main password.
    <b>Federated Identity</b>: It allows for "Single Sign-On" (SSO), reducing "password fatigue" for users.


    🔄 <b>OAuth Flow (Step-by-step)</b>
<b>Step 1: User clicks login</b>
App → Redirects to Google

<b>Step 2: User gives permission</b>
Google asks:
"Allow this app to access your email?"

<b>Step 3: Google sends authorization code</b>
Google → sends "code" to your backend

<b>Step 4: Backend exchanges code for token</b>
Node.js server → sends code to Google
Google → returns access_token

<b>Step 5: Access user data</b>
App → uses token → fetch user profile
📊 Flow Diagram
User → App → Google Login
     &nbsp; &nbsp; &nbsp; ← Authorization Code
App → Google (exchange code)
    &nbsp; &nbsp; &nbsp; ← Access Token
App → Fetch User Data

<a href="https://frontegg.com/blog/oauth#How_OAuth_works" target="_blank">How_OAuth_works</a>,
`,
          code1: ``,
          img: `../assets/images/node/oauth-overview.png.webp`
        },
        {
          text1: `<b>Node.js + Passport</b>
          Install: npm install passport-google-oauth20 jsonwebtoken`,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "Authentication & Authorization",
      note: [
        {
          text1: ``,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "Error Handling",
      note: [
        {
          definition: `Operational errors are expected failures such as validation, timeouts, database conflict, or dependency failure. Programmer errors indicate broken assumptions and usually require process isolation or controlled restart.`,
          interview: `What is a production-grade Express error strategy? Map domain errors to stable public codes, use a central error middleware, preserve 4xx input/authorization boundaries, never expose stack traces or database messages, attach correlation IDs, and classify retryable failures.`,
          text1: `<b>Real-time example: order checkout</b>
          <br/>• 400 for invalid request
          <br/>• 401 for missing/expired authentication
          <br/>• 403 for tenant or resource authorization
          <br/>• 409 for stock or optimistic-concurrency conflict
          <br/>• 429 for abuse or service limit
          <br/>• 502 for a payment or inventory dependency failure
          <br/>• 503 for database readiness failure
          <br/><br/>Return <code>{ code, message, requestId, details }</code>; do not leak SQL, Mongo, file paths, secrets, or stack traces.`,
          code1: `// --------------- Ex1 : domain error classes ----------------
class AppError extends Error {
  constructor(statusCode, code, message, options = {}) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.expose = options.expose ?? false;
  }
}

class ConflictError extends AppError {
  constructor(message = "Resource conflict") {
    super(409, "RESOURCE_CONFLICT", message, { expose: true });
  }
}

// --------------- Ex2 : async wrapper ----------------
const asyncRoute = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

// --------------- Ex3 : central handler ----------------
app.use((error, req, res, next) => {
  const status = error.statusCode || 500;
  req.log.error({
    err: error,
    requestId: req.requestId,
    method: req.method,
    path: req.path
  }, "request failed");

  res.status(status).json({
    code: error.code || "INTERNAL_ERROR",
    message: status < 500 && error.expose
      ? error.message
      : "Internal server error",
    requestId: req.requestId
  });
});`
        }
      ]
    },
    {
      id: 1,
      title: "Rate Limiting & Security Best Practices",
      note: [
        {
          definition: `Rate limiting constrains request volume by identity and/or resource. Redis or a distributed store is required when multiple Node replicas must share limits.`,
          interview: `How would you protect login and public APIs? Use a strict login key based on account plus IP, a general API key by tenant or user, sliding or fixed windows, retry metadata, bot protection, and a distributed Redis limiter. Never rely only on IP because NAT and proxies distort identity.`,
          text1: `<b>Real-time example: login abuse</b>
          <br/>• 5 attempts per account/IP for 15 minutes
          <br/>• 10 login attempts per IP for 1 minute
          <br/>• Progressive delay after repeated failures
          <br/>• Lockout or MFA escalation for a protected account
          <br/>• Audit event for suspicious patterns
          <br/><br/><b>API throttle example</b>
          <br/>• Free tenant: 100 requests/minute
          <br/>• Pro tenant: 1,000 requests/minute
          <br/>• Expensive report: 5 jobs/hour
          <br/>• Return <code>Retry-After</code> and remaining quota headers`,
          code1: `// --------------- Ex1 : Redis sliding-window limiter ----------------
import { createHash } from "node:crypto";

async function isLimited({ tenantId, userId, route }) {
  const identity = createHash("sha256")
    .update(\`\${tenantId}: \${userId}: \${route}\`)
    .digest("hex");
  const key = \`limit:\${identity}\`;
  const now = Date.now();
  const windowStart = now - 60_000;

  await redis.zRemRangeByScore(key, 0, windowStart);
  const count = await redis.zCard(key);
  if (count >= 100) return true;

  await redis.zAdd(key, { score: now, value: \`\${now}: \${crypto.randomUUID()}\` });
  await redis.expire(key, 60);
  return false;
}

// --------------- Ex2 : Express middleware ----------------
app.use("/api/v1", async (req, res, next) => {
  if (await isLimited({
    tenantId: req.user?.tenantId,
    userId: req.user?.id,
    route: req.route?.path || req.path
  })) {
    res.set("Retry-After", "60");
    return res.status(429).json({ code: "RATE_LIMITED" });
  }
  next();
});`
        }
      ]
    },
    {
      id: 1,
      title: "WebSockets with socket.io",
      note: [
        {
          definition: `WebSockets provide a persistent bidirectional channel after an HTTP upgrade. Socket.IO adds reconnection, acknowledgments, rooms, namespaces, transports, and adapters for cross-process fan-out.`,
          interview: `How would you build a real-time order dashboard across multiple API replicas? Authenticate the Socket.IO handshake, authorize tenant and order access on every join, publish domain events from the order service, and use a Redis adapter. Clients receive sequence numbers and reconnect with the last processed event ID. Critical actions should use acknowledgments and REST idempotency.`,
          text1: `<b>Real-time scenario: order tracking</b>
          <br/>1. Browser connects with short-lived access token
          <br/>2. Server verifies tenant and joins <code>tenant:&lt;tenantId&gt;</code>
          <br/>3. Order service writes a durable event
          <br/>4. Broker fan-out reaches all replicas
          <br/>5. Room membership receives <code>order.statusChanged</code>
          <br/>6. Client reconciles from REST API after reconnect
          <br/><br/>Never trust a socket room as database authorization. Recheck tenant access and resource ownership for join and command operations.`,
          code1: `// --------------- Ex1 : authenticated Socket.IO server ----------------
import { Server } from "socket.io";
import { createAdapter } from "@socket.io/redis-adapter";

const io = new Server(httpServer, {
  cors: { origin: ["https://app.example.com"], credentials: true },
  maxHttpBufferSize: 1e4,
  pingTimeout: 20_000
});

io.adapter(createAdapter(pubClient, subClient));

io.use(async (socket, next) => {
  try {
    socket.user = await verifyAccessToken(socket.handshake.auth.token);
    next();
  } catch {
    next(new Error("Unauthorized"));
  }
});

io.on("connection", (socket) => {
  socket.on("order:subscribe", async (orderId, ack) => {
    const order = await Order.findOne({
      _id: orderId,
      tenantId: socket.user.tenantId
    }).select("_id").lean();

    if (!order) return ack({ ok: false, code: "FORBIDDEN" });
    await socket.join(\`order:\${orderId}\`);
    ack({ ok: true, sequence: await getLastSequence(orderId) });
  });
});

// --------------- Ex2 : publish durable event ----------------
io.to(\`order:\${orderId}\`).emit("order.statusChanged", {
  sequence: event.sequence,
  orderId,
  status: "shipped",
  occurredAt: new Date().toISOString()
});`
        }
      ]
    },
    {
      id: 1,
      section: "Interview",
      title: "Interview",
      note: [
        {
          text1: `<b>Basic Node.js Questions</b>:
-> What is Node.js?
<b>Answer</b>: Node.js is an open-source, cross-platform runtime environment that allows JavaScript to be executed server-side. It uses the V8 JavaScript engine (from Google Chrome) and is event-driven, non-blocking, and designed to build scalable network applications.

-> What is the difference between Node.js and JavaScript in the browser?
<b>Answer</b>: Node.js allows JavaScript to run outside the browser, on the server-side. Unlike JavaScript in the browser, Node.js can access the file system, network, and other resources on the server. Additionally, Node.js uses the V8 engine, but lacks a built-in DOM like a browser.

-> What are the key features of Node.js?
<b>Answer</b>:
Non-blocking, event-driven I/O
Single-threaded with event looping
Fast and efficient due to the V8 engine
Cross-platform compatibility
Built-in libraries for HTTP, file system, etc.

-> What is npm?
<b>Answer</b>: npm (Node Package Manager) is the default package manager for Node.js. It allows developers to install, manage, and share reusable code in the form of packages or libraries.

-> How do you handle exceptions in Node.js?
<b>Answer</b>: Node.js has try/catch blocks for synchronous code and process.on('uncaughtException') for asynchronous code. However, it is recommended to use proper error handling patterns like callback-based error handling or Promises to catch errors in asynchronous code.

<b>Intermediate Node.js Questions</b>:
-> What is the event loop in Node.js?
<b>Answer</b>: The event loop is a key part of Node.js's non-blocking I/O model. It continuously checks the event queue for tasks to execute. If there are no tasks to execute, it waits. This allows Node.js to handle multiple concurrent requests without blocking the main thread.

-> What is the difference between synchronous and asynchronous code in Node.js?
<b>Answer</b>:
Synchronous code executes line by line, blocking the next line until the current one finishes.
Asynchronous code allows Node.js to handle multiple operations concurrently, executing callbacks once the operation completes, without blocking the rest of the code execution.

-> What are streams in Node.js?
<b>Answer</b>: Streams are objects that allow reading or writing data in a continuous manner. There are four types of streams in Node.js:
Readable streams: Streams from which data is read (e.g., fs.createReadStream).
Writable streams: Streams to which data is written (e.g., fs.createWriteStream).
Duplex streams: Streams that are both readable and writable (e.g., TCP sockets).
Transform streams: Duplex streams that modify the data as it's read and written (e.g., zlib for compression).

-> Explain the concept of middleware in Express.js.
<b>Answer</b>: Middleware are functions that have access to the request (req), response (res), and the next function in the request-response cycle. Middleware can perform actions like logging, authentication, validation, or modifying the request or response before passing control to the next middleware or route handler.

-> What is the purpose of the require function in Node.js?
<b>Answer</b>: require is used to import modules, JSON, or files in Node.js. It allows you to include functionality from other files and modules into your current file, enabling code reusability.

<b>Advanced Node.js Questions</b>:
-> What is the difference between process.nextTick(), setImmediate(), and setTimeout() in Node.js?
<b>Answer</b>:
process.nextTick() is used to defers the execution of a function until the next event loop cycle. It executes before any I/O events.
setImmediate() is executed on the next iteration of the event loop, after I/O events.
setTimeout() is executed after a specified delay (in milliseconds) and is placed in the timers phase of the event loop.

-> What are Cluster and Worker Threads in Node.js?
<b>Answer</b>:
Cluster: A built-in module to take advantage of multi-core systems by creating child processes that share the same server port. Each process runs in its own thread, allowing parallel execution.
Worker Threads: A module that allows JavaScript to run in multiple threads in a single Node.js process, useful for CPU-bound tasks.

-> What is the purpose of the Buffer class in Node.js?
<b>Answer</b>: The Buffer class is used to handle raw binary data in Node.js. It is especially useful for interacting with binary data like files, streams, and network protocols.

-> How do you implement authentication in a Node.js application?
<b>Answer</b>: Authentication in Node.js is often implemented using techniques like:
JWT (JSON Web Tokens): Tokens are issued after validating user credentials and used to authenticate subsequent requests.
Session-based authentication: Using cookies and server-side session stores.
OAuth: Used to authenticate users via third-party services like Google, Facebook, etc.

-> Explain the concept of "callback hell" in Node.js and how to avoid it.
<b>Answer</b>: "Callback hell" refers to nested callbacks, where callbacks are embedded inside other callbacks, making the code difficult to read and maintain. It can be avoided by:
Using Promises to manage asynchronous code more clearly.
Using async/await for writing asynchronous code in a synchronous style.

-> What is the EventEmitter class in Node.js?
<b>Answer</b>: The EventEmitter class allows objects to emit events and listen to those events. It’s commonly used in Node.js for handling events, such as requests in HTTP servers or custom events in applications.


<b>Practical Node.js & Performance Questions</b>:
-> How would you optimize the performance of a Node.js application?
<b>Answer</b>:
Use async/await or Promises to handle asynchronous code efficiently.
Implement load balancing with the Cluster module to utilize multi-core processors.
Cache frequently accessed data using in-memory stores like Redis.
Optimize database queries to reduce latency.
Minimize the use of blocking I/O operations.
Use tools like PM2 to monitor and manage the application in production.

-> How would you handle file uploads in Node.js?
<b>Answer</b>: You can use libraries like Multer or Busboy for handling multipart/form-data requests, which is commonly used for file uploads. Multer can be configured to store uploaded files on the server, in memory, or directly to cloud storage.

-> What is the role of package.json in a Node.js project?
<b>Answer</b>: The package.json file contains metadata about the project, such as its name, version, scripts, dependencies, and configuration settings. It’s used by npm to manage and install project dependencies.

-> How would you implement rate limiting in a Node.js application?
<b>Answer</b>: Rate limiting can be implemented using middleware in Express.js to limit the number of requests a client can make in a certain period. Libraries like express-rate-limit can be used for this purpose to prevent abuse or excessive API calls.

Node.js Tools & Libraries Questions:
-> What is PM2 and how is it useful in Node.js applications?
<b>Answer</b>: PM2 is a process manager for Node.js applications. It helps with managing, monitoring, and scaling applications in production. It supports clustering, automatic restarts, log management, and performance monitoring.

-> What are some common Node.js libraries used for web development?
<b>Answer</b>:
Express: For building web servers and APIs.
Socket.io: For real-time web applications (e.g., chat).
Mongoose: For interacting with MongoDB databases.
Passport.js: For authentication middleware.
JWT: For token-based authentication.

<b>Miscellaneous Questions</b>:
-> Explain the this keyword in Node.js.
<b>Answer</b>: The value of this depends on the context in which it is used. In Node.js:
In regular functions, this refers to the global object (or undefined in strict mode).
In object methods, this refers to the object the method is called on.
Arrow functions do not bind their own this; they inherit it from the surrounding lexical context.

-> What is the path module used for in Node.js?
<b>Answer</b>: The path module is used for working with and manipulating file and directory paths in a platform-independent way. Common methods include path.join(), path.resolve(), path.extname(), etc.

-> What is CORS, and how would you enable it in a Node.js/Express application?
<b>Answer</b>: CORS (Cross-Origin Resource Sharing) is a security feature implemented by browsers to control cross-origin requests. You can enable CORS in Node.js by using the cors middleware package in Express.

const cors = require('cors');
app.use(cors());`,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      section: 'Event Loop',
      title: "Event Loop",
      note: [
        {
          text1: `The Event Loop is a fundamental mechanism in Node.js that enables <b>non-blocking, asynchronous I/O operations</b>. Despite JavaScript being single-threaded, the Event Loop allows Node to offload tasks to the system kernel or a thread pool, allowing it to handle thousands of concurrent connections efficiently without waiting for any single task to finish
          
          
          <b>1. The Single-Threaded Nature</b>
Explain that while the Event Loop itself runs on a single thread (the Main Thread), Node.js uses the Libuv library to handle expensive tasks (like file system access or networking) in the background.

<b>2. Phase-Based Execution</b>
Mention that the loop operates in specific phases. A great "senior-level" detail is knowing the difference between setImmediate() and setTimeout():
    <b>setImmediate()</b>: Designed to execute once the current Poll phase completes (in the Check phase).
    <b>setTimeout()</b>: Executes after a minimum threshold of time has passed (in the Timers phase).

<b>3. Microtasks vs. Macrotasks</b>
This is often where candidates get tripped up. Explain that Microtasks (like <b>process.nextTick()</b> and <b>Promises</b>) are executed immediately after the current operation, before the loop moves to the next phase. Macrotasks (like <b>setTimeout</b> or I/O) are handled within their specific phases.

Essentially, the Event Loop's job is to look at the Call Stack and the Task Queue. If the Call Stack is empty, it takes the first thing on the queue and pushes it onto the stack to be executed.`,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "The Phases of the Event Loop",
      note: [
        {
          text1: `The loop consists of several distinct phases, each maintaining a queue of callbacks to execute. When the loop enters a phase, it executes any operations specific to that phase and then runs callbacks in that phase's queue until the queue is exhausted or the maximum number of callbacks has been reached.
          
          <b>Timers</b>	Executes callbacks scheduled by setTimeout() and setInterval().
<b>Pending Callbacks</b>	Executes I/O callbacks deferred to the next loop iteration (e.g., certain TCP errors).
<b>Idle, Prepare</b>	Used only internally by Node.js.
<b>Poll</b>	Retrieves new I/O events; Node will block here if appropriate.
<b>Check</b>	Executes setImmediate() callbacks.
<b>Close Callbacks</b>	Handles "close" events, like socket.on('close', ...).`,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "What is Libuv?",
      note: [
        {
          definition: `libuv is the cross-platform C library Node.js uses for its event loop, asynchronous I/O, timers, DNS helpers, subprocesses, and a small blocking thread pool.`,
          interview: `In a senior interview, explain a real request path. A Node HTTP request reaches the poll phase; socket I/O wakes libuv; a callback is queued; the event loop executes JavaScript; and a database driver or HTTP client completes over its own OS resources. libuv thread-pool work is used for APIs such as <code>fs</code>, <code>crypto.pbkdf2</code>, <code>zlib</code>, and some DNS operations. Increasing the thread pool does not make MongoDB queries faster.`,
          text1: `In short, Libuv is a multi-platform C library that provides support for asynchronous I/O based on event loops. It was originally developed specifically for Node.js to handle non-blocking operations, though it's now used by other languages like Julia and Luvit.

          -> Built in C lang -> uses (system kernel) -> has multiple threads

          Libuv is a C library that handles the Event Loop and Asynchronous I/O in Node.js. While the V8 engine executes JavaScript, Libuv is responsible for offloading system tasks (like networking or file system access) to the operating system or its internal thread pool, ensuring Node remains non-blocking.

          While the Event Loop runs on a single thread, Libuv maintains a Thread Pool (by default, 4 threads).

          <b>🔧 What exactly is libuv?</b>
libuv is a C library used by Node.js to handle:
-> Event loop
-> Asynchronous I/O (file, network, etc.)
-> Thread pool
-> System-level operations

🧠 <b>Why Node.js needs libuv?</b>
JavaScript alone cannot:
-> Read files asynchronously
-> Handle network requests efficiently
-> Manage OS-level tasks
👉 So Node.js delegates these tasks to libuv

⚙️ <b>How libuv works (simple flow)</b>
1) Your JS code runs (main thread)
2) When async task comes (like file read / API call):
    &nbsp; &nbsp; &nbsp; -> It is sent to libuv
3) libuv:
&nbsp; &nbsp; &nbsp; -> Uses <b>OS APIs</b> OR
&nbsp; &nbsp; &nbsp; -> Uses <b>thread pool</b>
4) Once task is done:
Callback is pushed to <b>event loop queue</b>
5) Event loop executes callback

🔁 <b>Example</b>
const fs = require('fs');
console.log("Start");
fs.readFile('file.txt', 'utf-8', (err, data) => {
  console.log("File Read Done");
});
console.log("End");
<b>Output</b>:
Start
End
File Read Done

👉 <b>Why?</b>
-> readFile is handled by libuv
-> It runs in background
-> Main thread continues execution

🧵 <b>Thread Pool in libuv</b>
libuv has a thread pool (default 4 threads) for:
-> File system operations
-> DNS lookup
-> Some crypto operations

🔑 <b>Key Features of libuv</b>
-> Event Loop implementation
-> Non-blocking I/O
-> Cross-platform (Windows, Linux, Mac)
-> Thread pool handling
-> Timers (setTimeout, setInterval)

<b>Real production scenario:</b> a PDF download endpoint reads a 2 GB file and a video API calls MongoDB. The download should use a stream; it must not read the complete file into memory. MongoDB waits should not consume libuv worker threads because drivers use native socket and OS I/O. A CPU-heavy invoice calculation should use a worker pool or queue, otherwise it blocks the single JavaScript event loop.

<b>Senior diagnostic:</b> if APIs slow down after 100 concurrent uploads, inspect event-loop delay, thread-pool saturation, connection pool exhaustion, and OS socket limits separately. They are different bottlenecks.
          `,
          code1: `// --------------- Ex1 : async file read (not suitable for 2 GB files) ----------------
const fs = require('node:fs');

console.log("Start");
fs.readFile("order-template.pdf", (error, data) => {
  if (error) throw error;
  console.log("File read done:", data.length);
});
console.log("End");

// --------------- Ex2 : production PDF stream ----------------
import { createReadStream } from "node:fs";
import { pipeline } from "node:stream/promises";

app.get("/orders/:id/invoice", async (req, res, next) => {
  try {
    const invoicePath = await invoiceService.getSignedLocalPath(req.params.id);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Cache-Control", "private, no-store");
    await pipeline(createReadStream(invoicePath), res);
  } catch (error) {
    next(error);
  }
});

// --------------- Ex3 : do not block the event loop ----------------
// Bad for large values: synchronous and CPU-heavy
const bad = calculateInvoiceTaxSync(10_000_000);

// Better: bounded worker-pool task or background queue
const result = await invoiceWorkerPool.exec({
  tenantId: req.user.tenantId,
  orderId: req.params.id
});

// --------------- Ex4 : thread pool setting before Node starts ----------------
// UV_THREADPOOL_SIZE=8 node dist/server.js
console.log(process.env.UV_THREADPOOL_SIZE ?? "default=4");`
        }
      ]
    },
    {
      id: 58,
      section: "Node.js Performance",
      title: "Cluster vs Worker Threads vs Child Processes",
      note: [
        {
          definition: `Cluster creates multiple Node.js process replicas. Worker threads share process resources and memory-addressable abstractions. Child processes are isolated OS processes with IPC or shell/stdin.`,
          interview: `A senior answer should match the workload. Use cluster or replicas to scale HTTP servers across CPUs. Use worker threads for CPU-intensive JavaScript within a process. Use child processes for strong isolation or external executables. Use queues when work should survive a process restart or run independently.`,
          text1: `<b>Real-time decision table</b>
          <br/>• 10,000 concurrent HTTP requests: scale replicas and connection pools
          <br/>• CPU-heavy PDF/CSV transformation: worker pool or queue
          <br/>• Third-party image command: child process with timeout
          <br/>• Scheduled invoice generation: queue, scheduler, and dead-letter flow
          <br/>• Stateful socket server: Redis adapter plus replica-safe session/room state`,
          code1: `// --------------- Ex1 : cluster HTTP server ----------------
import cluster from "node:cluster";
import os from "node:os";

if (cluster.isPrimary) {
  for (let i = 0; i < os.availableParallelism(); i++) cluster.fork();

  cluster.on("exit", (worker) => {
    if (!worker.exitedAfterDisconnect) {
      console.error("Worker exited unexpectedly", worker.process.pid);
      cluster.fork();
    }
  });
} else {
  await import("./server.js");
}

// --------------- Ex2 : worker pool API ----------------
const worker = new Worker(new URL("./tax-worker.js", import.meta.url));
worker.postMessage({ tenantId, orderId, lineItems });

worker.on("message", (result) => {
  if (result.error) return;
  res.json(result);
});

// --------------- Ex3 : external process ----------------
const converter = spawn("pdf-converter", ["--input", inputPath], {
  timeout: 60_000,
  env: { PATH: "/opt/app/bin:/usr/bin" }
});`
        }
      ]
    },
    {
      id: 1,
      title: "Microtasks (The \`Skip the Line\` Tasks)",
      note: [
        {
          text1: `Microtasks have the highest priority. They are executed <b>immediately after the current operation</b> and before the Event Loop moves on to the next phase or even renders the UI.

          <b>Definition</b>:
Microtasks are high-priority asynchronous callbacks that are executed immediately after the currently executing script completes, and before the event loop proceeds to the next phase of macrotasks. They are managed by the microtask queue, which is drained completely before the event loop continues.

    Examples: <b>Promise.then(), Promise.catch(), queueMicrotask()</b>, and in Node.js, <b>process.nextTick()</b> (though <b>nextTick</b> technically sits in its own special "super-priority" queue).
    
<b>1) Position in event loop</b>: Microtasks run between macrotask phases. After any callback finishes, Node.js empties the entire microtask queue before moving to the next event loop phase.
<b>Two types of microtasks in Node.js</b>:
    -> <b>process.nextTick() queue</b> - highest priority, runs before other microtasks
    -> <b>Promise microtask queue</b> - .then(), .catch(), .finally(), await continuations

    <b>Execution order</b>:
Code Current script → process.nextTick() callbacks → Promise callbacks → Next event loop phase
`,
          code1: `// ---------------- Ex : 1 -------------
             setTimeout(() => console.log('timeout'), 0);
   Promise.resolve().then(() => console.log('promise'));
   process.nextTick(() => console.log('nextTick'));
   console.log('sync');
   // Output: sync → nextTick → promise → timeout
   
   // ---------------- Ex : 2 -------------
   console.log(1)
setTimeout(() => console.log(2),0)
Promise.resolve().then(() => console.log(3))
console.log(4)
   `
        }
      ]
    },
    {
      id: 1,
      title: "What is thread pool",
      note: [
        {
          text1: `A thread pool is a group of worker threads that run tasks in the background instead of blocking the main thread.
          The thread pool is a pool of worker threads managed by libuv that Node.js uses to execute expensive, blocking operations off the main JavaScript thread, so the event loop doesn’t get blocked.
          
          

    1) <b>Why it exists</b>: Node.js is single-threaded for JS execution. But operations like file I/O, DNS lookup, crypto, and zlib are blocking. The thread pool handles these in parallel without blocking the main thread.

    2) <b>Default size</b>: 4 threads. You can change it with UV_THREADPOOL_SIZE environment variable. Max is 1024.
    
    <b>Changing the Size</b>
You can increase the capacity of your application by changing the UV_THREADPOOL_SIZE environment variable before the process starts. The maximum size is typically 1024.
Bash

# Example: Setting the pool to 8 threads
export UV_THREADPOOL_SIZE=8
node app.js

<b>How it Fits in the Architecture</b>
Node.js isn't purely single-threaded. It uses the Event Loop for most tasks, but delegates specific "blocking" operations to the libuv thread pool.
    <b>The Event Loop</b>: Handles non-blocking I/O (like network requests) using the OS kernel.
    <b>The Thread Pool</b>: Handles expensive or blocking tasks that the kernel doesn't provide an asynchronous interface for.

<b>What Tasks Go to the Thread Pool?</b>
Not everything uses the pool. Libuv specifically delegates these four main areas to it:
    <b>File System (fs)</b>: Most file operations (reading, writing, renaming) are synchronous at the OS level, so Node uses the pool to keep them from blocking the Event Loop.
    <b>Cryptography (crypto)</b>: Functions like <b>pbkdf2, scrypt</b>, or <b>randomBytes</b> are CPU-intensive and are offloaded to avoid freezing the app.
    <b>Zlib</b>: Compression and decompression tasks (like <b>gzip</b>) are CPU-heavy and handled here.
    <b>DNS</b>: Specifically <b>dns.lookup()</b>, because it is a synchronous call depending on OS configurations.

    👉 “Thread pool executes blocking tasks in the background <b>asynchronously from JavaScript’s point of view</b>”
    <b>Main thread:</b>
Hey libuv, I need to read file contents but that is a time consuming task. I don't want to block further code from being executed during this time. Can I offload this task to you?

🧠 <b>Conversation (What actually happens)</b>
<b>Main Thread (JavaScript)</b>:
“Hey libuv, I need to read file contents. It’s slow. I don’t want to block execution. Can you handle it?”

<b>libuv</b>:
“Sure 👍 I’ll take this task and send it to my thread pool. You continue executing your code.”

⚙️ <b>Behind the scenes</b>
1) You call:
fs.readFile('file.txt', (err, data) => {
  console.log(data);
});

2) Node.js does:
&nbsp; &nbsp; &nbsp; -> Sends request to libuv
&nbsp; &nbsp; &nbsp; -> libuv assigns it to a worker thread (thread pool)
3) Meanwhile:
&nbsp; &nbsp; &nbsp; -> Main thread keeps running other code (non-blocking ✅)
4) Once file reading is done:
&nbsp; &nbsp; &nbsp; -> libuv → pushes callback into callback queue
5) Event Loop checks:
&nbsp; &nbsp; &nbsp; -> “Is call stack empty?”
&nbsp; &nbsp; &nbsp; -> If yes → executes your callback

🔥 <b>So your dialogue becomes:</b>
Main Thread → “Offload this task?”
libuv → “Done. I’ll notify you when finished.”
Event Loop → “Callback ready? Let me execute it.”

💡 <b>Key Concepts in your example</b>
-> <b>libuv</b> → handles async operations (I/O, file, network)
-> <b>Thread Pool</b> → does heavy tasks (like file reading)
-> <b>Event Loop</b> → brings result back to main thread
-> <b>Non-blocking</b> → main thread never waits



🔐 <b>What are Crypto Operations?</b>
Crypto operations are tasks related to:
-> Securing data
-> Encrypting / decrypting
-> Hashing passwords
-> Generating secure keys
👉 In simple words:
“Anything that makes data secure or unreadable without a key”

🔥 <b>Common Crypto Operations in Node.js</b>
<b>1. Hashing (Most common 🔥)</b>
const crypto = require('crypto');

crypto.createHash('sha256')
  .update('password123')
  .digest('hex');

👉 Converts data → fixed-length string
👉 Used for:
-> Password storage
-> Data integrity

<b>2. Password Hashing (Heavy task ⚡)</b>
crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', callback);

👉 Used for:
Secure password storage
👉 This is CPU-intensive → goes to Thread Pool



<b>So where is Thread Pool NOT involved?</b>
Thread pool is NOT used for:
Database queries
HTTP/API calls
Network requests

Because these are:
👉 Already asynchronous at OS level

⚠️ Simple analogy
Thread pool worker = person doing task step-by-step (synchronous)
Main thread = doesn’t wait → continues work (asynchronous)
`,
          code1: ``
        }
      ]
    },
    {
      id: 31,
      section: "Node.js Runtime",
      title: "Event Loop and Microtasks",
      note: [
        {
          definition: `<b>The event loop</b> schedules callbacks from timers, I/O, immediate callbacks, close callbacks, and pending operations. <code>process.nextTick()</code> and Promise microtasks run before normal event-loop scheduling resumes.`,
          interview: `How do <code>process.nextTick()</code>, <code>queueMicrotask()</code>, <code>Promise.then()</code>, <code>setTimeout()</code>, and <code>setImmediate()</code> differ?
<br/><br/>NextTick callbacks run before microtasks and can starve I/O if recursively scheduled. Promise microtasks run after each callback in modern Node.js. Timers run in the timers phase, while <code>setImmediate()</code> runs in the check phase. Exact timer-versus-immediate ordering can differ between the main module and inside I/O callbacks.`,
          text1: `<b>Senior performance rules</b>
          <br/>• Never block the event loop with CPU-heavy synchronous work
          <br/>• Use worker threads or child processes for CPU-bound jobs
          <br/>• Reuse buffers and avoid large repeated allocations
          <br/>• Detect event-loop delay with monitoring
          <br/>• Use queues and backpressure for burst traffic`,
          code1: `// --------------- Ex1 : event-loop order ----------------
process.nextTick(() => console.log("nextTick"));
Promise.resolve().then(() => console.log("promise"));
setTimeout(() => console.log("timeout"), 0);
setImmediate(() => console.log("immediate"));
console.log("sync");

// sync
// nextTick
// promise
// then timeout/immediate based on execution context`
        }
      ]
    },
    {
      id: 32,
      section: "Node.js Runtime",
      title: "V8, libuv and the Runtime",
      note: [
        {
          definition: `<b>V8</b> parses and executes JavaScript. <b>libuv</b> provides asynchronous I/O and the event loop. Node.js C++ bindings connect JavaScript APIs to V8 and the operating system.`,
          interview: `Explain Node.js internals in an architecture interview. V8 JIT-compiles hot JavaScript, while libuv manages the event loop and thread pool. Network and database operations are usually asynchronous, while CPU and some blocking APIs still consume process resources.`,
          text1: `<b>Runtime responsibilities</b>
          <br/>• V8: parsing, compilation, execution, garbage collection
          <br/>• libuv: event loop, thread pool, OS abstraction
          <br/>• Node bindings: bridge JavaScript to native APIs
          <br/>• Core modules: HTTP, FS, crypto, streams, process, URL
          <br/><br/>Measure garbage collection, heap, RSS, external memory, event-loop delay, and active handles before tuning.`,
          code1: `// --------------- Ex1 : runtime diagnostics ----------------
console.log(process.version);
console.log(process.memoryUsage());
console.log(require("node:os").availableParallelism?.());
console.log(require("node:perf_hooks").performance.now());`
        }
      ]
    },
    {
      id: 33,
      section: "Modules",
      title: "CommonJS and ECMAScript Modules",
      note: [
        {
          definition: `<b>CommonJS</b> uses <code>require()</code>, <code>module.exports</code>, and a synchronous cache. <b>ES modules</b> use static <code>import</code>/<code>export</code> syntax, live bindings, and a module graph.`,
          interview: `How would you migrate a legacy CJS application to ESM? Inventory require/import patterns, change file modes explicitly, replace <code>__dirname</code> and <code>__filename</code>, handle CJS defaults and named exports, and migrate package-by-package or release behind tests. Do not mix module loaders unnecessarily.`,
          text1: `<b>ESM conventions</b>
          <br/>• Use <code>"type": "module"</code> for package-level ESM
          <br/>• Use <code>.mjs</code> for explicit ESM
          <br/>• Use <code>.cjs</code> for explicit CommonJS
          <br/>• Use <code>import.meta.url</code> for the module URL
          <br/>• Use package subpath imports for stable internal boundaries`,
          code1: `// --------------- Ex1 : ESM ----------------
import path from "node:path";
import { fileURLToPath } from "node:url";

export function servicePath() {
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), "service");
}

// --------------- Ex2 : ESM package ----------------
{
  "type": "module",
  "exports": "./src/index.js"
}`
        }
      ]
    },
    {
      id: 34,
      section: "Async JavaScript",
      title: "Promises, Cancellation and Timeouts",
      note: [
        {
          definition: `A Promise represents a future result. <code>async/await</code> adds structured control flow. <code>AbortController</code> can propagate cancellation through fetch and supported APIs.`,
          interview: `How do you prevent hung requests and unhandled Promise rejections? Enforce connection and response timeouts, use AbortController, await or return every Promise, centralize error handling, and avoid fire-and-forget work in HTTP handlers.`,
          text1: `<b>Promise composition</b>
          <br/>• <code>Promise.all</code> fails fast
          <br/>• <code>Promise.allSettled</code> preserves partial success
          <br/>• <code>Promise.any</code> resolves on the first fulfilled value
          <br/>• <code>Promise.race</code> returns the first settled value
          <br/><br/>Use bounded concurrency; <code>Promise.all</code> over an unbounded array can create memory and rate-limit pressure.`,
          code1: `// --------------- Ex1 : timeout and cancellation ----------------
async function fetchJson(url, timeoutMs = 5000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

// --------------- Ex2 : bounded concurrency ----------------
const results = await Promise.allSettled(items.map(fetchItem));`
        }
      ]
    },
    {
      id: 35,
      section: "Streams",
      title: "Readable, Writable and Transform Streams",
      note: [
        {
          definition: `Streams process data incrementally instead of buffering the whole payload. Backpressure prevents a fast producer from overwhelming a slow consumer.`,
          interview: `How do you handle a large file upload or download safely? Stream from disk or object storage, apply size and type limits, validate while streaming, use <code>pipeline()</code> for cleanup and error propagation, and avoid converting chunks into one large string or Buffer.`,
          text1: `<b>Stream types</b>
          <br/>• Readable: source
          <br/>• Writable: destination
          <br/>• Duplex: independent read/write sides
          <br/>• Transform: data passes through and changes
          <br/><br/><code>pipeline()</code> is preferred over manual <code>pipe()</code> for production because it destroys streams and propagates failures consistently.`,
          code1: `// --------------- Ex1 : safe pipeline ----------------
import { pipeline } from "node:stream/promises";
import { createReadStream, createWriteStream } from "node:fs";

await pipeline(
  createReadStream("input.csv"),
  async function* (source) {
    for await (const chunk of source) yield chunk;
  },
  createWriteStream("output.csv")
);`
        }
      ]
    },
    {
      id: 36,
      section: "Buffers",
      title: "Buffers and Binary Data",
      note: [
        {
          definition: `A Buffer represents raw bytes outside JavaScript's string model. It is used for files, network protocols, encryption, hashes, and binary payloads.`,
          interview: `What are Buffer encoding and endianness concerns? Choose explicit encodings, validate byte lengths, use read/write methods for protocol offsets, and define byte order with explicit BE or LE methods.`,
          text1: `<b>Security and correctness</b>
          <br/>• Validate buffer size before allocation
          <br/>• Check offset and length before reading
          <br/>• Specify UTF-8 or another encoding explicitly
          <br/>• Do not accept arbitrary user input as a Buffer size
          <br/>• Use stream or multipart upload limits for large files`,
          code1: `// --------------- Ex1 : encoding ----------------
const bytes = Buffer.from("MERN", "utf8");
console.log(bytes.toString("hex"));
console.log(bytes.toString("base64"));

// --------------- Ex2 : binary integer ----------------
const packet = Buffer.alloc(4);
packet.writeUInt32BE(0x12345678, 0);
console.log(packet.readUInt32BE(0).toString(16));`
        }
      ]
    },
    {
      id: 37,
      section: "Concurrency",
      title: "Worker Threads",
      note: [
        {
          definition: `Worker threads run JavaScript on separate threads with independent V8 contexts. They communicate through message ports and support transfer or shared memory.`,
          interview: `Use worker threads for CPU-heavy JavaScript, not ordinary database or HTTP work. Reuse a pool, validate message schemas, transfer ArrayBuffers when ownership transfer is intended, and propagate worker errors.`,
          text1: `<b>Worker thread rules</b>
          <br/>• Create a bounded pool rather than one worker per request
          <br/>• Serialize only small control messages
          <br/>• Transfer large ArrayBuffers instead of copying
          <br/>• Terminate stuck workers with resource and timeout controls
          <br/>• Use processes or containers for stronger isolation`,
          code1: `// --------------- Ex1 : worker entry ----------------
import { parentPort } from "node:worker_threads";

parentPort.on("message", ({ bytes }) => {
  parentPort.postMessage({ checksum: calculateChecksum(bytes) });
});

// --------------- Ex2 : transfer bytes ----------------
worker.postMessage({ bytes }, [bytes.buffer]);`
        }
      ]
    },
    {
      id: 38,
      section: "Concurrency",
      title: "Child Processes",
      note: [
        {
          definition: `Child-process APIs run external commands or separate Node.js processes. <code>spawn()</code> streams output, <code>execFile()</code> buffers it, and <code>fork()</code> provides Node.js IPC.`,
          interview: `What is the safest way to execute OS commands? Use fixed executable paths and argument arrays, never build shell strings from user input, set timeout and output limits, restrict environment variables, and isolate privileged or untrusted work.`,
          text1: `<b>API selection</b>
          <br/>• <code>spawn</code>: streaming and long-running work
          <br/>• <code>execFile</code>: fixed executable and buffered output
          <br/>• <code>fork</code>: Node.js child with IPC
          <br/>• <code>exec</code>: shell syntax only when genuinely required
          <br/><br/>Shell injection is a common Node.js vulnerability in image, PDF, and admin tooling.`,
          code1: `// --------------- Ex1 : safe execution ----------------
import { spawn } from "node:child_process";

const child = spawn("converter", ["--input", inputPath, "--output", outputPath], {
  timeout: 60_000,
  env: { PATH: "/usr/bin:/bin" }
});

child.on("error", console.error);
child.on("exit", (code, signal) => console.log({ code, signal }));`
        }
      ]
    },
    {
      id: 39,
      section: "Scaling",
      title: "Clustering and Horizontal Scaling",
      note: [
        {
          definition: `Clustering runs multiple Node.js worker processes, each serving the same application. Horizontal scaling runs replicas on multiple hosts or containers behind a load balancer.`,
          interview: `How do you scale Node.js without unsafe in-memory assumptions? One process per CPU or container replica, externalize sessions and cache, route scheduled work through a distributed scheduler, implement health checks, and perform graceful rolling shutdown.`,
          text1: `<b>Production model</b>
          <br/>• Stateless application replicas
          <br/>• External database, Redis, object storage, and queue
          <br/>• Load balancer with health probes
          <br/>• Per-process and cluster-wide metrics
          <br/>• Rolling deploy and connection draining
          <br/>• Leader election for singleton jobs`,
          code1: `// --------------- Ex1 : primary/worker model ----------------
import cluster from "node:cluster";
import os from "node:os";

if (cluster.isPrimary) {
  for (let i = 0; i < os.availableParallelism(); i++) cluster.fork();
  cluster.on("exit", (worker) => {
    if (!worker.exitedAfterDisconnect) cluster.fork();
  });
} else {
  await import("./server.js");
}`
        }
      ]
    },
    {
      id: 40,
      section: "Express",
      title: "Middleware Pipeline",
      note: [
        {
          definition: `Express middleware is a function that can parse or decorate a request, call <code>next()</code>, end the response, or pass an error. Middleware executes in registration order.`,
          interview: `How do you debug middleware that leaves requests hanging? Identify the middleware in the order, confirm it calls <code>next()</code> or sends a response exactly once, return from async handlers, and ensure error middleware has four parameters.`,
          text1: `<b>Recommended order</b>
          <br/>1. Request ID and tracing
          <br/>2. Security headers and CORS
          <br/>3. Body parsing and size limits
          <br/>4. Authentication
          <br/>5. Authorization
          <br/>6. Validation
          <br/>7. Handler
          <br/>8. 404
          <br/>9. Central error handler`,
          code1: `// --------------- Ex1 : middleware ----------------
app.use((req, res, next) => {
  req.requestId = crypto.randomUUID();
  res.setHeader("x-request-id", req.requestId);
  next();
});

app.use("/api", authenticate);
app.use("/api", authorize("api:read"));

app.use((error, req, res, next) => {
  req.log.error({ error, requestId: req.requestId }, "request failed");
  res.status(error.statusCode || 500).json({
    error: error.expose ? error.message : "Internal Server Error"
  });
});`
        }
      ]
    },
    {
      id: 41,
      section: "API Design",
      title: "REST Contracts and Idempotency",
      note: [
        {
          definition: `REST APIs expose resource-oriented operations with HTTP methods and status codes. An idempotent operation produces the same server result if repeated.`,
          interview: `How do you make write APIs retry-safe? Use idempotency keys, database unique constraints, optimistic or pessimistic concurrency, and stable response codes. GET, PUT, and DELETE should be semantically repeatable, while POST requires explicit idempotency support.`,
          text1: `<b>Contract quality</b>
          <br/>• Document OpenAPI and versioned schemas
          <br/>• Use stable pagination and filtering
          <br/>• Return validation details without leaking internals
          <br/>• Set cache-control and ETags correctly
          <br/>• Enforce request size and query complexity
          <br/>• Propagate request and trace identifiers`,
          code1: `// --------------- Ex1 : resource endpoints ----------------
GET    /api/v1/orders
POST   /api/v1/orders
GET    /api/v1/orders/:id
PATCH  /api/v1/orders/:id
DELETE /api/v1/orders/:id

// --------------- Ex2 : idempotency key ----------------
await fetch("/api/v1/payments", {
  method: "POST",
  headers: { "Idempotency-Key": key },
  body: JSON.stringify(payment)
});`
        }
      ]
    },
    {
      id: 42,
      section: "Security",
      title: "Authentication and Authorization",
      note: [
        {
          definition: `Authentication proves identity. Authorization proves permission to access a resource or action. Authentication must be followed by server-side authorization on every protected operation.`,
          interview: `Which session model would you choose for MERN? Prefer secure, HttpOnly, SameSite cookies for browser sessions when CSRF protection fits the threat model. If JWT is required, validate issuer, audience, algorithm, expiration, key ID, and required claims, and define refresh and revocation behavior.`,
          text1: `<b>Controls</b>
          <br/>• MFA for privileged and recovery flows
          <br/>• Short-lived access credentials
          <br/>• Secure refresh-token rotation
          <br/>• Server-side permission checks
          <br/>• Object-level authorization
          <br/>• Key rotation and secret storage
          <br/>• Security event audit logs`,
          code1: `// --------------- Ex1 : secure cookie ----------------
res.cookie("session", signedSessionId, {
  httpOnly: true,
  secure: true,
  sameSite: "strict",
  maxAge: 15 * 60 * 1000
});

// --------------- Ex2 : object-level authorization ----------------
const order = await Order.findById(orderId);
if (!order || order.tenantId !== req.user.tenantId) {
  throw new ForbiddenError();
}`
        }
      ]
    },
    {
      id: 43,
      section: "Security",
      title: "Node.js OWASP Security",
      note: [
        {
          definition: `Node.js security includes dependency safety, input validation, output encoding, secret control, secure HTTP configuration, resource limits, safe file/process handling, and centralized logging.`,
          interview: `What security work should a senior Node.js developer own? Threat modeling, secure dependencies and CI, least privilege, parameterized database access, SSRF and path traversal controls, prototype-pollution prevention, denial-of-service limits, and incident-ready logs.`,
          text1: `<b>Major risks</b>
          <br/>• Injection and command injection
          <br/>• Broken object-level authorization
          <br/>• Excessive data exposure
          <br/>• SSRF and unsafe redirects
          <br/>• Prototype pollution and unsafe deserialization
          <br/>• Secrets in source, logs, images, and environments
          <br/>• Dependency and container supply-chain compromise`,
          code1: `// --------------- Ex1 : headers and CORS ----------------
import helmet from "helmet";
import cors from "cors";

app.use(helmet());
app.use(cors({ origin: ["https://app.example.com"], credentials: true }));

// --------------- Ex2 : prototype-safe lookup ----------------
const value = Object.hasOwn(config, key) ? config[key] : undefined;

// --------------- Ex3 : never use untrusted shell strings ----------------
spawn("convert", ["--input", inputPath, "--output", outputPath]);`
        }
      ]
    },
    {
      id: 44,
      section: "Validation",
      title: "Schema and Domain Validation",
      note: [
        {
          definition: `Validation rejects malformed or forbidden input before it reaches business logic. Schema validation checks structure and types; domain validation checks invariants and state transitions.`,
          interview: `Where should validation happen? At HTTP boundaries for request shape and limits, in reusable domain services for invariants, and in the database for constraints that must survive every caller.`,
          text1: `<b>Validation practices</b>
          <br/>• Reject unknown fields when strictness is required
          <br/>• Normalize identifiers and dates explicitly
          <br/>• Bound arrays, strings, numbers, and nesting depth
          <br/>• Keep validation errors safe and structured
          <br/>• Revalidate domain state before side effects
          <br/>• Use database constraints for uniqueness and integrity`,
          code1: `// --------------- Ex1 : Zod example ----------------
import { z } from "zod";

const orderSchema = z.object({
  tenantId: z.string().uuid(),
  items: z.array(z.object({
    productId: z.string().uuid(),
    quantity: z.number().int().positive().max(100)
  })).min(1).max(50),
  note: z.string().max(500).optional()
}).strict();

const result = orderSchema.safeParse(req.body);
if (!result.success) return res.status(400).json(result.error.flatten());`
        }
      ]
    },
    {
      id: 45,
      section: "MongoDB",
      title: "Data Modeling and Mongoose",
      note: [
        {
          definition: `MongoDB is document-oriented. Mongoose adds schema casting, validation, middleware, model methods, references, population, and query helpers. A document model should follow read and update access patterns.`,
          interview: `How do you choose embedded data versus references? Embed data read together and written with the same lifecycle, while referencing independently owned or unbounded data. Enforce bounded arrays, index compound queries, and use aggregation only for deliberate server-side computation.`,
          text1: `<b>Production guidance</b>
          <br/>• Keep documents below practical size limits
          <br/>• Use lean reads for high-throughput JSON responses
          <br/>• Select and paginate fields explicitly
          <br/>• Create indexes matching filter and sort order
          <br/>• Measure with explain plans
          <br/>• Use transactions for short cross-document invariants`,
          code1: `// --------------- Ex1 : lean query ----------------
const order = await Order.findById(orderId)
  .select("status tenantId total")
  .lean();

// --------------- Ex2 : compound index ----------------
orderSchema.index({ tenantId: 1, status: 1, createdAt: -1 });

// --------------- Ex3 : short transaction ----------------
const session = await mongoose.startSession();
await session.withTransaction(async () => {
  await reserveInventory(payload, { session });
  await createOrder(payload, { session });
});
await session.endSession();`
        }
      ]
    },
    {
      id: 46,
      section: "MongoDB",
      title: "Transactions and Idempotency",
      note: [
        {
          definition: `MongoDB transactions provide atomic commit or rollback across the operations participating in the session. Idempotency ensures repeating an operation does not duplicate its external effect.`,
          interview: `How do you safely retry writes after network uncertainty? Store a unique idempotency key and request hash, compare repeated requests, enforce database uniqueness, retry transient MongoDB errors, and keep transaction work short.`,
          text1: `<b>Consistency patterns</b>
          <br/>• Idempotency key for client writes
          <br/>• Optimistic concurrency for lost-update prevention
          <br/>• Outbox pattern for reliable event publication
          <br/>• Inbox/deduplication for consumers
          <br/>• Saga or compensation for distributed workflows
          <br/>• Transaction retries for transient commit failures`,
          code1: `// --------------- Ex1 : optimistic update ----------------
const result = await Order.updateOne(
  { _id: orderId, version: expectedVersion },
  { $set: update, $inc: { version: 1 } }
);
if (result.matchedCount !== 1) throw new ConflictError();

// --------------- Ex2 : idempotency record ----------------
await IdempotencyRequest.findOneAndUpdate(
  { key, requestHash },
  { $setOnInsert: { state: "processing" } },
  { upsert: true, new: true }
);`
        }
      ]
    },
    {
      id: 47,
      section: "Caching",
      title: "Redis and Cache Stampedes",
      note: [
        {
          definition: `Redis provides in-memory caching, counters, locks, rate limiting, sessions, Pub/Sub, streams, and queues. A cache stampede occurs when many concurrent misses regenerate the same value.`,
          interview: `How do you design cache invalidation and stampede protection? Use cache-aside, bounded TTL with jitter, single-flight locks or stale-while-revalidate, tenant-aware keys, and explicit invalidation after writes.`,
          text1: `<b>Cache safety</b>
          <br/>• Cache is optional, not a source of truth
          <br/>• Set TTL and stale policy
          <br/>• Include tenant and authorization context in keys
          <br/>• Never cache secrets or publicize private data
          <br/>• Monitor hit ratio, eviction, latency, and memory
          <br/>• Use Redis HA and persistence based on data criticality`,
          code1: `// --------------- Ex1 : cache-aside ----------------
const key = \`profile:\${tenantId}: \${id}\`;
const cached = await redis.get(key);
if (cached) return JSON.parse(cached);

const profile = await Profile.findById(id).lean();
if (profile) {
  await redis.set(key, JSON.stringify(profile), "EX", 300);
}
return profile;`
        }
      ]
    },
    {
      id: 48,
      section: "Background Jobs",
      title: "Queues, Retries and Dead Letters",
      note: [
        {
          definition: `A queue moves asynchronous work outside request handling. Workers acknowledge durable processing only after the side effect succeeds or becomes safely replayable.`,
          interview: `How do you make jobs reliable? Use unique job IDs, request deduplication, exponential backoff with jitter, bounded attempts, idempotent handlers, a dead-letter queue, replay tooling, and payload validation.`,
          text1: `<b>At-least-once behavior</b>
          <br/>• Duplicate deliveries are normal
          <br/>• Make side effects idempotent
          <br/>• Bound retries and processing time
          <br/>• Move poison jobs to DLQ
          <br/>• Alert on queue depth and oldest job age
          <br/>• Use inbox/outbox patterns across services`,
          code1: `// --------------- Ex1 : enqueue ----------------
await queue.add("send-welcome", { userId }, {
  jobId: \`welcome:\${userId}\`,
  attempts: 5,
  backoff: { type: "exponential", delay: 30_000 }
});

// --------------- Ex2 : worker ----------------
const worker = new Worker("send-welcome", async (job) => {
  await sendWelcomeEmail(job.data.userId);
}, { connection, concurrency: 10 });`
        }
      ]
    },
    {
      id: 49,
      section: "Real-time",
      title: "WebSockets and Server-Sent Events",
      note: [
        {
          definition: `WebSockets provide bidirectional persistent connections. Server-Sent Events provide a one-way HTTP stream. Socket.IO adds reconnection, rooms, acknowledgments, and fallback transport.`,
          interview: `How do you scale real-time features? Authenticate the handshake, authorize every room or event, validate message size and rate, use Redis or broker adapters for fan-out, and handle reconnection, heartbeats, sequence numbers, and slow clients.`,
          text1: `<b>Protocol choice</b>
          <br/>• WebSocket: low-latency bidirectional interaction
          <br/>• SSE: server pushes and simple resumability
          <br/>• Polling: compatibility fallback
          <br/>• Queue/broker: durable or cross-instance events
          <br/><br/>Do not let WebSocket state become the source of truth for security or business data.`,
          code1: `// --------------- Ex1 : Socket.IO ----------------
io.use(async (socket, next) => {
  try {
    socket.user = await verifyToken(socket.handshake.auth.token);
    next();
  } catch {
    next(new Error("Unauthorized"));
  }
});

io.on("connection", (socket) => {
  socket.on("join:project", async (projectId, ack) => {
    if (!await canRead(socket.user, projectId)) return ack({ error: "Forbidden" });
    await socket.join(\`project:\${projectId}\`);
    ack({ ok: true });
  });
});`
        }
      ]
    },
    {
      id: 50,
      section: "Observability",
      title: "Logging, Metrics and Tracing",
      note: [
        {
          definition: `Observability combines structured logs, metrics, distributed traces, request IDs, dashboards, and alerts so teams can explain system behavior in production.`,
          interview: `How do you instrument a MERN system? Propagate trace context, log request and domain events in JSON, redact sensitive fields, emit latency and error histograms, and alert on SLO burn and saturation rather than isolated symptoms.`,
          text1: `<b>Production telemetry</b>
          <br/>• Redact authorization, passwords, cards, and tokens
          <br/>• Include service, tenant, trace, and request IDs
          <br/>• Record dependency latency and retries
          <br/>• Separate audit logs from operational logs
          <br/>• Track queue lag and oldest job age
          <br/>• Define SLOs and actionable alerts`,
          code1: `// --------------- Ex1 : structured event ----------------
logger.info({
  event: "order.created",
  requestId: req.requestId,
  traceId: req.traceId,
  tenantId,
  orderId,
  durationMs
});

// --------------- Ex2 : Pino redaction ----------------
const logger = pino({
  redact: ["req.headers.authorization", "*.password", "*.token"]
});`
        }
      ]
    },
    {
      id: 51,
      section: "Reliability",
      title: "Timeouts, Retries and Circuit Breakers",
      note: [
        {
          definition: `Reliability patterns bound work and isolate dependency failures. Retries handle transient errors; circuit breakers prevent repeated calls to unhealthy dependencies.`,
          interview: `How do you call a failing external API? Set connection and response timeouts, retry only safe failures with exponential backoff and jitter, enforce a retry budget and concurrency limit, and open a circuit after the failure threshold.`,
          text1: `<b>Reliability rules</b>
          <br/>• Every network call needs a timeout
          <br/>• Retry transient network and 429/5xx failures selectively
          <br/>• Never retry unsafe POST requests without idempotency
          <br/>• Limit bulkheads and concurrency
          <br/>• Define fail-open or fail-closed behavior
          <br/>• Record circuit state and dependency errors`,
          code1: `// --------------- Ex1 : bounded retry ----------------
async function retry(fn, attempts = 3) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (attempt === attempts) break;
      await new Promise((resolve) =>
        setTimeout(resolve, (2 ** attempt * 100) + Math.random() * 100)
      );
    }
  }
  throw lastError;
}`
        }
      ]
    },
    {
      id: 52,
      section: "Lifecycle",
      title: "Graceful Shutdown and Health Checks",
      note: [
        {
          definition: `Graceful shutdown stops accepting traffic, drains requests and jobs, flushes telemetry, closes resources, and exits within the platform timeout. Health checks distinguish liveness from readiness.`,
          interview: `How do you perform zero-downtime Node.js deploys? Remove readiness, stop the listener, drain active requests and workers, flush logs and traces, close database and cache clients, and force exit only after the shutdown deadline.`,
          text1: `<b>Health semantics</b>
          <br/>• Liveness: process is alive
          <br/>• Readiness: dependencies are available and traffic is safe
          <br/>• Startup: initialization has completed
          <br/>• Shutdown: drain and close
          <br/>• SIGTERM and SIGINT handlers
          <br/>• Forced exit timeout`,
          code1: `// --------------- Ex1 : shutdown ----------------
let draining = false;
async function shutdown(signal) {
  if (draining) return;
  draining = true;
  console.log(\`Received \${signal}; draining\`);
  server.close(async () => {
    await worker.close();
    await mongoose.disconnect();
    await redis.quit();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 30_000).unref();
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);`
        }
      ]
    },
    {
      id: 53,
      section: "Performance",
      title: "Profiling and Memory Diagnostics",
      note: [
        {
          definition: `Profiling identifies hot CPU functions and allocations. Heap snapshots identify retained objects, and event-loop metrics identify blocking or saturation.`,
          interview: `How do you diagnose a memory leak or high latency? Reproduce under realistic workload, capture CPU and heap profiles, compare heap snapshots, inspect dominators and active handles, monitor GC and event-loop delay, and correlate with deploy and traffic changes.`,
          text1: `<b>Diagnostics</b>
          <br/>• Chrome inspector and CPU samples
          <br/>• Heap snapshots and retained size
          <br/>• Event-loop utilization and delay
          <br/>• Heap, RSS, external memory
          <br/>• Active handles and request duration
          <br/>• Database and network dependency latency
          <br/><br/>Do not tune GC or thread pool based only on anecdotes.`,
          code1: `// --------------- Ex1 : event-loop histogram ----------------
import { monitorEventLoopDelay } from "node:perf_hooks";

const histogram = monitorEventLoopDelay({ resolution: 20 });
histogram.enable();
setInterval(() => {
  console.log({
    p99Ms: histogram.percentile(99) / 1e6,
    maxMs: histogram.max / 1e6
  });
  histogram.reset();
}, 60_000);

// --------------- Ex2 : memory snapshot ----------------
console.log(process.memoryUsage());`
        }
      ]
    },
    {
      id: 54,
      section: "Testing",
      title: "Unit, Integration and E2E Testing",
      note: [
        {
          definition: `Unit tests isolate functions and domain rules, integration tests validate modules and infrastructure contracts, and E2E tests validate complete user flows.`,
          interview: `What testing approach would you require for Node.js? Unit-test domain logic and edge cases, integration-test real HTTP/database behavior using containers, contract-test API consumers, and keep E2E coverage focused on critical flows.`,
          text1: `<b>Coverage priorities</b>
          <br/>• Validation and domain edge cases
          <br/>• Authentication and authorization matrix
          <br/>• Database constraints and transaction rollback
          <br/>• HTTP status and error contracts
          <br/>• Queue retries and idempotency
          <br/>• Graceful shutdown
          <br/>• Deployed smoke tests`,
          code1: `// --------------- Ex1 : node:test ----------------
import test from "node:test";
import assert from "node:assert/strict";

test("rejects non-positive quantity", () => {
  assert.throws(() => validateQuantity(0), /positive/);
});

// --------------- Ex2 : HTTP integration ----------------
const response = await request(app)
  .post("/api/v1/orders")
  .set("Authorization", "Bearer test")
  .send(validOrder);
assert.equal(response.status, 201);`
        }
      ]
    },
    {
      id: 55,
      section: "Deployment",
      title: "Docker, Configuration and CI/CD",
      note: [
        {
          definition: `Deployment packages an immutable application artifact and injects environment-specific configuration. CI validates, scans, packages, and promotes the artifact across environments.`,
          interview: `How do you deploy a Node.js service securely? Build once, publish immutable digests, run as non-root, use a minimal image, scan dependencies and images, externalize secrets, validate configuration at startup, and perform health-based rolling deploys.`,
          text1: `<b>Container practices</b>
          <br/>• Multi-stage build
          <br/>• Reproducible <code>npm ci</code> install
          <br/>• Non-root runtime user
          <br/>• Minimal production dependencies
          <br/>• CPU and memory limits
          <br/>• Read-only filesystem where possible
          <br/>• Rollback and post-deploy smoke test`,
          code1: `// --------------- Ex1 : Dockerfile shape ----------------
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runtime
USER node
WORKDIR /app
COPY --from=build --chown=node:node /app ./
EXPOSE 3000
CMD ["node", "dist/server.js"]`
        }
      ]
    },
    {
      id: 56,
      section: "Architecture",
      title: "Monolith and Microservices",
      note: [
        {
          definition: `A monolith deploys a single application, while microservices deploy independently owned components. Modular boundaries can provide many benefits without immediate distributed infrastructure.`,
          interview: `How do you decide the architecture? Start modular unless independent scaling, deployment, ownership, or availability justify microservices. Split by business capability and data ownership, not by technical class or controller. Add network contracts and observability before externalizing services.`,
          text1: `<b>Trade-offs</b>
          <br/>• Monolith: simple deployment and local transactions
          <br/>• Modular monolith: boundary clarity without distributed failure
          <br/>• Microservices: independent release and scaling
          <br/>• Distributed cost: network, data consistency, tracing, and operations
          <br/><br/>Premature microservices usually increase latency and coordination without solving the actual bottleneck.`,
          code1: `// --------------- Ex1 : modular layout ----------------
src/
  modules/
    billing/
    orders/
    users/
  shared/
    auth/
    database/
    logging/
  app/`
        }
      ]
    },
    {
      id: 57,
      section: "System Design",
      title: "Senior Node.js Interview Scenarios",
      note: [
        {
          definition: `Senior system-design answers should cover requirements, API contracts, data model, consistency, scale, security, reliability, observability, deployment, and failure modes.`,
          interview: `How would you design a scalable notification system?
<br/><br/>Define delivery and latency SLOs, separate ingestion from processing, use partitioned queues and idempotent workers, store delivery state durably, add retries and dead-letter handling, support tenant and template authorization, and monitor queue lag and provider success.`,
          text1: `<b>Chat system considerations</b>
          <br/>• Durable message storage
          <br/>• Partitioned real-time fan-out
          <br/>• Offline message delivery
          <br/>• Sequence numbers and deduplication
          <br/>• Presence in Redis or ephemeral state
          <br/>• Authorization per conversation
          <br/>• Rate limits and moderation
          <br/>• Audit and retention policy`,
          code1: `// --------------- Ex1 : notification API ----------------
POST /api/v1/notifications
{
  "tenantId": "tenant-1",
  "templateId": "welcome",
  "recipientId": "user-1",
  "data": { "name": "Anand" }
}

// --------------- Ex2 : delivery status ----------------
{
  "id": "notification-123",
  "state": "queued",
  "attempt": 0,
  "nextAttemptAt": null
}`
        }
      ]
    },
    {
      id: 58,
      section: "Express Architecture",
      title: "Controller, Service and Repository Boundaries",
      note: [
        {
          definition: `Production Express applications separate transport adaptation, use-case logic, persistence, and infrastructure. Controllers parse HTTP and invoke a service; services enforce domain rules; repositories isolate MongoDB queries; infrastructure adapters communicate with queues, storage, and external APIs.`,
          interview: `How would you structure a high-maintenance MERN backend? Organize by feature/domain module, keep framework objects out of domain services, inject dependencies for testing, use one transaction boundary for each use case, and expose commands/events rather than raw HTTP documents.`,
          text1: `<b>Real-time checkout flow</b>
          <br/>• Controller validates HTTP and calls <code>createOrder(command)</code>
          <br/>• Service loads catalog and inventory, applies tenant rules, and creates an outbox event
          <br/>• Repository commits order, stock update, and outbox in one Mongo transaction or retryable workflow
          <br/>• Transaction publisher sends <code>order.created</code>
          <br/>• Email, invoice, analytics, and shipping become independent consumers
          <br/><br/>Do not put Mongoose queries and <code>req/res</code> objects directly inside every route file.`,
          code1: `// --------------- Ex1 : feature layout ----------------
src/
  modules/
    orders/
      orders.controller.js
      orders.service.js
      orders.repository.js
      orders.schema.js
      orders.routes.js
      orders.events.js
    inventory/
  shared/
    errors/
    middleware/
    mongo/
    queue/
    telemetry/

// --------------- Ex2 : service use case ----------------
async function createOrder(command) {
  assertTenant(command.tenantId);
  const prices = await catalogRepository.getActivePrices(command.items);
  const total = calculateTotal(command.items, prices);

  return orderRepository.createWithInventory({
    ...command,
    total,
    status: "PENDING_PAYMENT"
  });
}`
        }
      ]
    },
    {
      id: 59,
      section: "Express Data Protection",
      title: "Multi-Tenant Isolation and Object-Level Authorization",
      note: [
        {
          definition: `Multi-tenancy isolates data and operations by tenant. Object-level authorization verifies that the authenticated principal owns or has permission for the exact resource being accessed.`,
          interview: `What is more important than hiding tenant IDs in URLs? Every tenant-scoped query must include tenant context, every mutation must verify ownership and authorization, every index and unique key must account for tenant scope, and every cache/broker key must include tenant identity. Do not rely on frontend filtering.`,
          text1: `<b>Real-time SaaS scenario</b>
          <br/>• User belongs to multiple tenants
          <br/>• Access token contains tenant-independent identity
          <br/>• Request selects one tenant through a secure tenant context
          <br/>• Middleware verifies membership and role
          <br/>• Repository receives an immutable tenant ID
          <br/>• Mongo indexes begin with <code>tenantId</code> for tenant isolation
          <br/><br/>An IDOR bug occurs when <code>/orders/123</code> works for another tenant. Test it explicitly.`,
          code1: `// --------------- Ex1 : tenant context middleware ----------------
async function tenantContext(req, res, next) {
  const tenantId = req.headers["x-tenant-id"];
  if (!tenantId) return res.status(400).json({ code: "TENANT_REQUIRED" });

  const membership = await TenantMembership.findOne({
    tenantId,
    userId: req.user.id,
    active: true
  }).lean();

  if (!membership) return res.status(403).json({ code: "TENANT_FORBIDDEN" });
  req.tenant = Object.freeze({ id: tenantId, role: membership.role });
  next();
}

// --------------- Ex2 : every owner query includes tenant ----------------
const order = await Order.findOne({
  _id: req.params.orderId,
  tenantId: req.tenant.id
}).lean();

if (!order) throw new NotFoundError("Order not found");

// --------------- Ex3 : tenant-aware unique key ----------------
orderSchema.index({ tenantId: 1, externalOrderNumber: 1 }, { unique: true });`
        }
      ]
    },
    {
      id: 60,
      section: "MongoDB",
      title: "Indexes, Explain Plans and Cardinality",
      note: [
        {
          definition: `An index stores field values in a searchable structure. MongoDB uses an execution plan to match queries, sort data, and access documents. The ESR rule groups indexes by equality filters, sort fields, and range filters.`,
          interview: `How would you diagnose a slow order search? Capture the query shape and parameters, run <code>explain("executionStats")</code>, inspect total keys examined and documents examined, verify the winning plan, add a compound index matching tenant equality, status equality, createdAt range/sort, and remove unused indexes rather than creating broad indexes.`,
          text1: `<b>Real-time example</b>
          <br/>Query: tenant, status = PAID, createdAt from 30 days ago, newest first.
          <br/><code>{ tenantId: 1, status: 1, createdAt: -1 }</code> supports equality, equality, and sort/range order.
          <br/><br/><b>Senior signals</b>
          <br/>• <code>docsExamined / nReturned</code> should remain reasonable
          <br/>• <code>SORT_KEY_GENERATOR</code> means the sort may lack index support
          <br/>• COLLSCAN means a collection scan occurred
          <br/>• IXSCAN is not automatically fast: poor selectivity can still inspect many keys
          <br/>• High write volume makes every extra index expensive`,
          code1: `// --------------- Ex1 : query and explain ----------------
const filter = {
  tenantId: req.tenant.id,
  status: "PAID",
  createdAt: { $gte: thirtyDaysAgo }
};

const explain = await Order.find(filter)
  .sort({ createdAt: -1 })
  .limit(50)
  .explain("executionStats");

// --------------- Ex2 : matching compound index ----------------
OrderSchema.index({ tenantId: 1, status: 1, createdAt: -1 });

// --------------- Ex3 : measured API query ----------------
const orders = await Order.find(filter)
  .select("_id status total createdAt")
  .sort({ createdAt: -1 })
  .limit(50)
  .lean();`
        }
      ]
    },
    {
      id: 61,
      section: "MongoDB",
      title: "Cursor Pagination and Sorting",
      note: [
        {
          definition: `Cursor pagination uses a stable continuation token rather than a changing offset. It prevents skips and duplicates while rows are inserted or modified.`,
          interview: `How do you paginate a large order table? Never expose raw Mongo ObjectIds if the API contract does not need them. Encode the sort tuple, tenant ID, and last cursor into a signed opaque token. Index the exact sort fields and validate cursor/tie-breaker values.`,
          text1: `<b>Why offset pagination fails</b>
          <br/>• <code>skip(100000)</code> is expensive
          <br/>• A document inserted before page 2 shifts every offset
          <br/>• Page count becomes unstable
          <br/><br/><b>Production pattern</b>
          <br/>Sort by <code>createdAt</code> plus <code>_id</code>, then fetch records where the tuple is greater or less than the cursor. The cursor must be opaque and tenant-bound.`,
          code1: `// --------------- Ex1 : keyset filter ----------------
const nextFilter = cursor
  ? {
      tenantId,
      $or: [
        { createdAt: { $lt: cursor.createdAt } },
        { createdAt: cursor.createdAt, _id: { $lt: cursor._id } }
      ]
    }
  : { tenantId };

const rows = await Order.find(nextFilter)
  .sort({ createdAt: -1, _id: -1 })
  .limit(limit + 1)
  .lean();

const hasMore = rows.length > limit;
if (hasMore) rows.pop();

const nextCursor = hasMore
  ? encodeCursor({
      tenantId,
      createdAt: rows.at(-1).createdAt,
      _id: rows.at(-1)._id
    })
  : null;`
        }
      ]
    },
    {
      id: 62,
      section: "MongoDB",
      title: "Aggregation Pipeline for Reporting",
      note: [
        {
          definition: `The aggregation pipeline executes document stages in a server-side stream. It is useful for grouping, joins, projected reports, and transformations but can consume CPU and memory if stages are poorly placed.`,
          interview: `How would you calculate monthly revenue for a dashboard? Add tenant/status/date filters first, use an index when possible, project only needed fields, group by a stable UTC bucket, sort the result, and use a bounded time range. For large precomputed reporting, build materialized reports rather than aggregating millions of live documents per request.`,
          text1: `<b>Real-time example: tenant revenue</b>
          <br/>• Match one tenant and paid status
          <br/>• Match a bounded date range
          <br/>• Project only tenant, total, and createdAt
          <br/>• Convert createdAt to UTC month
          <br/>• Group totals and count
          <br/>• Cache or precompute historical periods
          <br/><br/>Use <code>$lookup</code> sparingly in high-volume APIs. Prefer denormalized read models or scheduled reporting for heavy joins.`,
          code1: `// --------------- Ex1 : monthly revenue ----------------
const report = await Order.aggregate([
  {
    $match: {
      tenantId,
      status: "PAID",
      createdAt: { $gte: startDate, $lt: endDate }
    }
  },
  { $project: { total: 1, createdAt: 1 } },
  {
    $group: {
      _id: {
        year: { $year: "$createdAt" },
        month: { $month: "$createdAt" }
      },
      revenue: { $sum: "$total" },
      orderCount: { $sum: 1 }
    }
  },
  { $sort: { "_id.year": 1, "_id.month": 1 } }
], { allowDiskUse: true, maxTimeMS: 10_000 });`
        }
      ]
    },
    {
      id: 63,
      section: "MongoDB",
      title: "Bulk Writes and Write Batching",
      note: [
        {
          definition: `Bulk operations send many database writes together, reducing network round trips. <code>ordered</code> operations stop at the first error; unordered operations continue and return per-operation failures.`,
          interview: `How would you import 100,000 product records safely? Validate and transform in bounded batches, use upsert keys, run ordered bulk only when dependencies require order, use unordered bulk for independent records, retry transient network or rate-limit failures, and store failed row IDs for replay.`,
          text1: `<b>Real-time import design</b>
          <br/>• Accept file through object storage
          <br/>• Start a durable import job
          <br/>• Validate in chunks
          <br/>• Batch 500–2,000 operations
          <br/>• Use unique tenant/SKU upsert keys
          <br/>• Record success/failure counters
          <br/>• Retry safely; never reprocess a partially unknown write as if new`,
          code1: `// --------------- Ex1 : tenant-safe bulk upsert ----------------
const operations = batch.map((row) => ({
  updateOne: {
    filter: { tenantId, sku: row.sku },
    update: {
      $set: {
        name: row.name,
        price: row.price,
        updatedAt: new Date()
      },
      $setOnInsert: { tenantId, sku: row.sku }
    },
    upsert: true
  }
}));

const result = await Product.bulkWrite(operations, {
  ordered: false,
  retryWrites: true
});

console.log({
  matched: result.matchedCount,
  modified: result.modifiedCount,
  upserted: result.upsertedCount
});`
        }
      ]
    },
    {
      id: 64,
      section: "MongoDB",
      title: "Change Streams and Real-Time Updates",
      note: [
        {
          definition: `MongoDB Change Streams emit insert, update, replace, delete, and invalidate events for collection or database change data. They are commonly used for cache invalidation and event publication, but do not replace a transactional outbox for strong delivery guarantees.`,
          interview: `Can you use Change Streams instead of an outbox? They are useful for internal projection and cache updates, but delivery can be affected by resume-token loss and retention. A durable outbox is usually better when a database event must trigger a mandatory external side effect such as payment or notification.`,
          text1: `<b>Real-time cache invalidation scenario</b>
          <br/>• Watch tenant and operation type
          <br/>• Resume using a durable resume token
          <br/>• Delete tenant-aware cache keys
          <br/>• Publish only non-sensitive domain events
          <br/>• Reconcile projections on startup
          <br/>• Alert on stream lag or invalidation`,
          code1: `// --------------- Ex1 : cache invalidation stream ----------------
const pipeline = [
  {
    $match: {
      "operationType": { $in: ["insert", "update", "replace"] },
      "fullDocument.tenantId": tenantId
    }
  }
];

const changeStream = Order.watch(pipeline, {
  fullDocument: "updateLookup"
});

changeStream.on("change", async (event) => {
  const orderId = event.documentKey._id;
  await redis.del(\`order:\${tenantId}: \${orderId}\`);
  await changeStreamResume.save(event._id);
});

// --------------- Ex2 : resume after restart ----------------
const token = await changeStreamResume.read();
const stream = Order.watch(pipeline, token ? { resumeAfter: token } : {});`
        }
      ]
    },
    {
      id: 65,
      section: "MongoDB",
      title: "Connection Pool, Timeouts and Read/Write Concerns",
      note: [
        {
          definition: `The MongoDB driver maintains a connection pool. Read/write concern controls consistency and acknowledgment. Read preference selects primary or secondary eligible reads.`,
          interview: `How do you prevent database timeouts from exhausting all Node connections? Create one client per application process, configure small bounded pools, set server selection and socket timeouts, apply operation timeout, use retryable writes and short transactions, and monitor pool wait queues. A longer timeout hides saturation rather than resolving it.`,
          text1: `<b>Real-time e-commerce scenario</b>
          <br/>• Orders use primary with majority write concern
          <br/>• Analytics use secondary-preferred with bounded staleness
          <br/>• Catalog reads can use read preference configured for latency
          <br/>• Transaction writes remain majority acknowledged
          <br/>• Write retries must preserve idempotency
          <br/><br/>Never create a MongoClient inside a request or Mongoose model. It creates pools, sockets, and monitoring loops unnecessarily.`,
          code1: `// --------------- Ex1 : MongoClient configuration ----------------
const client = new MongoClient(process.env.MONGO_URI, {
  maxPoolSize: 30,
  minPoolSize: 5,
  maxConnecting: 10,
  serverSelectionTimeoutMS: 5_000,
  socketTimeoutMS: 20_000,
  waitQueueTimeoutMS: 5_000,
  retryWrites: true,
  retryReads: true
});

await client.connect();

// --------------- Ex2 : operation-level concern ----------------
await ordersCollection.updateOne(
  { _id: orderId, tenantId },
  { $set: { status: "PAID" } },
  {
    upsert: false,
    writeConcern: { w: "majority", journal: true },
    maxTimeMS: 5_000
  }
);`
        }
      ]
    },
    {
      id: 66,
      section: "MongoDB",
      title: "Schema Migrations and Backward Compatibility",
      note: [
        {
          definition: `MongoDB schema migrations change documents without requiring a fixed table migration. Safe migration uses backward-compatible application code, versioned document shapes, batched updates, and rollback plans.`,
          interview: `How do you rename a Mongo field in a live application? Release code that reads old and new fields, backfill in batches, monitor/document migration progress, switch writes to the new shape, then remove old-field fallbacks only after rollback is no longer required. Never migrate millions of documents synchronously during deployment.`,
          text1: `<b>Real-time example: add taxAmount</b>
          <br/>1. Deploy version 1 that reads <code>taxAmount ?? calculateTax()</code>
          <br/>2. Deploy version 2 that writes <code>taxAmount</code>
          <br/>3. Start batched migration workers
          <br/>4. Track migrated count and failures
          <br/>5. Validate totals and field shape
          <br/>6. Add strict validation and remove fallback later
          <br/><br/>Do not stop reads/writes just because a collection migration is large.`,
          code1: `// --------------- Ex1 : expanded-safe Mongoose field ----------------
const orderSchema = new mongoose.Schema({
  taxAmount: { type: Number, default: 0, min: 0 },
  schemaVersion: { type: Number, default: 2 }
});

// --------------- Ex2 : migration worker batch ----------------
while (true) {
  const rows = await Order.find({
    schemaVersion: { $lt: 2 },
    taxAmount: { $exists: false }
  }).limit(500).lean();

  if (!rows.length) break;

  const operations = rows.map((order) => ({
    updateOne: {
      filter: { _id: order._id, schemaVersion: { $lt: 2 } },
      update: {
        $set: {
          taxAmount: calculateLegacyTax(order),
          schemaVersion: 2
        }
      }
    }
  }));

  await Order.bulkWrite(operations, { ordered: false });
}`
        }
      ]
    },
    {
      id: 67,
      section: "Full MERN System Design",
      title: "Checkout System: Node, Express and MongoDB",
      note: [
        {
          definition: `A senior checkout design coordinates request validation, payment authorization, inventory reservation, order persistence, idempotency, outbox publication, asynchronous invoices, and graceful failure handling.`,
          interview: `Walk through a production checkout. Authenticate and tenant-select the cart, validate inventory and price server-side, create an idempotency record, atomically reserve stock and create a pending order, call payment with the order ID and idempotency key, then publish an order event. Never trust browser totals or stock state.`,
          text1: `<b>Failure modes and responses</b>
          <br/>• Cart changed: 409 and return current prices
          <br/>• Stock exhausted: 409 and reserve no stock
          <br/>• Payment timeout: leave pending and reconcile
          <br/>• Payment webhook replay: deduplicate by event ID
          <br/>• Invoice failure: retry queue, do not reverse paid order
          <br/>• Mongo commit unknown: query idempotency key before retry
          <br/>• Webhook arrives before transaction commit: outbox/reconciliation`,
          code1: `// --------------- Ex1 : Mongo transaction with idempotency ----------------
async function placeOrder(command) {
  const session = await mongoose.startSession();

  try {
    return await session.withTransaction(async () => {
      const existing = await IdempotentRequest.findOne({
        key: command.idempotencyKey,
        tenantId: command.tenantId
      }).session(session);

      if (existing) return existing.result;

      await reserveInventory(command, session);
      const order = await createPendingOrder(command, session);

      await IdempotentRequest.create([{
        key: command.idempotencyKey,
        tenantId: command.tenantId,
        requestHash: command.requestHash,
        result: { orderId: order.id, status: order.status }
      }], { session });

      await Outbox.create([{
        type: "order.pending",
        aggregateId: order.id,
        payload: { tenantId: command.tenantId, orderId: order.id }
      }], { session });

      return { orderId: order.id, status: "PENDING_PAYMENT" };
    });
  } finally {
    await session.endSession();
  }
}

// --------------- Ex2 : payment call ----------------
const payment = await paymentGateway.charge({
  amount: serverValidatedTotal,
  currency: "USD",
  idempotencyKey: \`payment: \${orderId}\`,
  timeoutMs: 8_000
});`
        }
      ]
    },
    {
      id: 68,
      section: "Senior Node.js Runtime",
      title: "Libuv, Event Loop, Thread Pool and Worker Threads - Complete Real-Time Guide",
      note: [
        {
          definition: `libuv is Node.js's C library for event-loop scheduling, OS I/O, timers, networking handles, subprocesses, and a blocking thread pool. V8 executes JavaScript; libuv coordinates I/O and callbacks; and the operating system completes network, socket, epoll/kqueue/IOCP, or file operations. The JavaScript event loop runs on the main thread, not across all CPU cores.`,
          interview: `Example interviewer answer: "A browser sends POST /orders. Express reads it on a libuv socket callback and moves the request through middleware. JSON parsing and validation execute on the JavaScript main thread. A MongoDB query is sent to the driver and the event loop continues processing other requests. When the socket completes, libuv queues a callback. File, DNS, zlib, or crypto.pbkdf2 work may use the default four libuv threads. CPU-heavy invoice generation should not run on the main thread; it should use a bounded worker pool or queue. The fix for slow MongoDB is indexes, pool sizing, timeout, and data modeling—not UV_THREADPOOL_SIZE."`,
          text1: `<b>Step-by-step request flow</b>
          <br/>1. The browser opens a TCP connection.
          <br/>2. The OS socket becomes readable.
          <br/>3. libuv receives the socket notification.
          <br/>4. An Express callback executes on the main JavaScript thread.
          <br/>5. Middleware validates headers, body, authentication, and authorization.
          <br/>6. MongoDB or Redis work starts asynchronously; the main thread is free for more requests.
          <br/>7. The database socket completes and libuv queues the driver callback.
          <br/>8. JavaScript updates the response and calls <code>res.end()</code>.
          <br/>9. libuv performs the non-blocking socket write.
          <br/><br/><b>Event-loop phases</b>
          <br/>• Timers: <code>setTimeout</code>/<code>setInterval</code> callbacks
          <br/>• Pending callbacks: some OS I/O callbacks
          <br/>• Poll: retrieve I/O and execute I/O callbacks
          <br/>• Check: <code>setImmediate</code> callbacks
          <br/>• Close callbacks: socket/process close events
          <br/><br/><b>Microtasks</b>
          <br/><code>process.nextTick</code> has special priority and can starve later work if recursively scheduled. Promise callbacks and queueMicrotask run as microtasks. A microtask can run after a JavaScript callback and before the event-loop moves to the next phase. Do not use recursive nextTick as a work loop.
          <br/><br/><b>libuv thread pool</b>
          <br/>It is not a general worker pool for application CPU tasks. The default pool size is four. Typical pool work includes file-system APIs, <code>crypto.pbkdf2</code>, <code>scrypt</code>, <code>zlib</code>, and some DNS operations. MongoDB and HTTP network I/O normally use OS sockets and do not consume a pool worker while waiting.
          <br/><br/><b>Worker threads</b>
          <br/>Use <code>worker_threads</code> for CPU-heavy JavaScript such as report rendering, large arrays, image metadata, or cryptographic transformations. Keep a fixed pool; do not create a worker for every request. Worker threads have separate V8 contexts and communicate through message ports.
          <br/><br/><b>Real production diagnosis</b>
          <br/>If one endpoint becomes slow, measure event-loop delay, CPU, GC, MongoDB query latency, Redis latency, connection pools, and OS limits. A 100 ms synchronous tax calculation on the main thread is more severe than on a background worker because it delays every other request.`,
          code1: `// --------------- Ex1 : observe event-loop phases ----------------
const fs = require("node:fs");

console.log("1. synchronous");

fs.readFile("large.csv", (error, data) => {
  console.log("4. fs callback from libuv");
  if (error) throw error;
});

Promise.resolve().then(() => console.log("3. promise microtask"));
process.nextTick(() => console.log("2. nextTick"));

setImmediate(() => console.log("6. immediate"));
setTimeout(() => console.log("5. timer"), 0);

// Expected: sync, nextTick, promise, then timer/immediate may vary.

// --------------- Ex2 : stream a real file without buffering it ----------------
import { createReadStream } from "node:fs";
import { pipeline } from "node:stream/promises";

app.get("/orders/:orderId/invoice.pdf", async (req, res, next) => {
  try {
    const invoicePath = await invoiceStore.findLocalPath({
      tenantId: req.tenant.id,
      orderId: req.params.orderId
    });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment");
    await pipeline(createReadStream(invoicePath), res);
  } catch (error) {
    next(error);
  }
});

// --------------- Ex3 : bounded CPU worker pool ----------------
import { Worker } from "node:worker_threads";
import os from "node:os";

const workers = [];
for (let i = 0; i < Math.min(4, os.availableParallelism()); i++) {
  workers.push(new Worker(new URL("./tax.worker.js", import.meta.url)));
}

let workerIndex = 0;

function calculateTaxOnWorker(payload) {
  return new Promise((resolve, reject) => {
    const worker = workers[workerIndex++ % workers.length];
    const onMessage = (result) => {
      worker.off("message", onMessage);
      worker.off("error", onError);
      resolve(result);
    };
    const onError = (error) => {
      worker.off("message", onMessage);
      worker.off("error", onError);
      reject(error);
    };
    worker.once("message", onMessage);
    worker.once("error", onError);
    worker.postMessage(payload);
  });
}

// --------------- Ex4 : tax.worker.js ----------------
import { parentPort } from "node:worker_threads";

parentPort.on("message", ({ tenantId, orderId, lineItems }) => {
  try {
    let taxableAmount = 0;
    for (const item of lineItems) taxableAmount += item.price * item.quantity;

    const tax = taxableAmount * 0.18;
    parentPort.postMessage({ tenantId, orderId, tax, taxableAmount });
  } catch (error) {
    parentPort.postMessage({ error: error.message });
  }
});

// --------------- Ex5 : monitor event-loop delay ----------------
import { monitorEventLoopDelay } from "node:perf_hooks";

const loopDelay = monitorEventLoopDelay({ resolution: 20 });
loopDelay.enable();

setInterval(() => {
  console.log({
    eventLoopP99Ms: loopDelay.percentile(99) / 1e6,
    eventLoopMaxMs: loopDelay.max / 1e6
  });
  loopDelay.reset();
}, 60_000);`
        }
      ]
    },
    {
      id: 69,
      section: "Senior Express Architecture",
      title: "Layered Architecture and Async Error Handling - Real-Time Checkout",
      note: [
        {
          definition: `A production Express module separates HTTP adaptation, application use cases, domain rules, persistence, and infrastructure. Controllers should be thin; services should coordinate use cases; repositories should isolate database behavior; and middleware should enforce transport and security boundaries.`,
          interview: `A strong answer: "For POST /checkout, the route validates body and authentication, the controller creates a command, the application service loads server-side prices and inventory, and the repository performs the transactional write and outbox insert. The central error middleware maps domain errors to stable HTTP errors and logs a redacted error with request, trace, and tenant IDs. A Promise rejection must be returned to Express or caught in an async wrapper; otherwise a 500 will not be handled consistently."`,
          text1: `<b>Why this architecture</b>
          <br/>• Controllers do not contain Mongo transactions or payment SDK calls
          <br/>• Domain services do not depend on <code>req</code> or <code>res</code>
          <br/>• Repositories receive tenant and identifiers explicitly
          <br/>• External dependencies are injected and can be replaced in tests
          <br/>• One use case owns one transaction boundary
          <br/>• HTTP status mapping stays in the transport adapter
          <br/><br/><b>Middleware order</b>
          <br/>1. request ID, trace ID, metrics
          <br/>2. security headers and CORS
          <br/>3. body size limit and JSON parser
          <br/>4. authentication
          <br/>5. tenant selection and membership
          <br/>6. authorization
          <br/>7. body validation
          <br/>8. idempotency lookup
          <br/>9. route handler
          <br/>10. 404
          <br/>11. central error middleware
          <br/><br/><b>Operational vs programmer errors</b>
          <br/>A stock conflict or bad request is an operational/domain error and should return a safe 409/400 response. A programmer error such as an invalid invariant or unexpected <code>undefined</code> should be logged and usually terminate or isolate only the failed worker. Do not expose stack traces to clients.
          <br/><br/><b>Real checkout failure example</b>
          <br/>The browser sends an old price. The service loads current prices from MongoDB and returns 409 <code>PRICE_CHANGED</code> with a refreshed total. It does not save the browser-provided amount. A Mongo timeout returns 503/504 depending on SLO. A payment timeout returns 202 PENDING and starts reconciliation.`,
          code1: `// --------------- Ex1 : folder layout ----------------
src/
  modules/
    checkout/
      checkout.routes.js
      checkout.controller.js
      checkout.service.js
      checkout.repository.js
      checkout.schema.js
      checkout.errors.js
  shared/
    middleware/
      authenticate.js
      tenant.js
      validate.js
      requestContext.js
      errorHandler.js
    mongo/
    payments/
    observability/

// --------------- Ex2 : async route wrapper ----------------
export const asyncRoute = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

// --------------- Ex3 : controller ----------------
router.post(
  "/checkout",
  authenticate,
  tenantContext,
  validate(checkoutSchema),
  asyncRoute(async (req, res) => {
    const result = await checkoutService.checkout({
      tenantId: req.tenant.id,
      userId: req.user.id,
      idempotencyKey: req.header("Idempotency-Key"),
      cartId: req.validatedBody.cartId,
      paymentMethodId: req.validatedBody.paymentMethodId
    });

    res.status(result.statusCode).json({
      orderId: result.orderId,
      status: result.status,
      requestId: req.requestId
    });
  })
);

// --------------- Ex4 : domain error --------------------------------
export class AppError extends Error {
  constructor(statusCode, code, message, expose = true) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.expose = expose;
  }
}

export class PriceChangedError extends AppError {
  constructor(refreshedTotal) {
    super(409, "PRICE_CHANGED", "Cart prices changed", true);
    this.details = { refreshedTotal };
  }
}

// --------------- Ex5 : application service ----------------
async function checkout(command) {
  if (!command.idempotencyKey) {
    throw new AppError(400, "IDEMPOTENCY_KEY_REQUIRED", "Missing key");
  }

  const cart = await cartRepository.findOwnedCart(
    command.tenantId,
    command.userId,
    command.cartId
  );
  if (!cart) throw new AppError(404, "CART_NOT_FOUND", "Cart not found");

  const serverPrices = await catalogRepository.getPrices(
    command.tenantId,
    cart.items.map((item) => item.productId)
  );
  const serverTotal = calculateServerTotal(cart.items, serverPrices);

  if (cart.submittedTotal !== serverTotal) {
    throw new PriceChangedError(serverTotal);
  }

  return checkoutRepository.createPendingOrder({
    ...command,
    serverTotal,
    cart
  });
}

// --------------- Ex6 : central Express error middleware ----------------
app.use((error, req, res, next) => {
  const statusCode = error.statusCode || 500;

  req.log.error({
    err: error,
    tenantId: req.tenant?.id,
    requestId: req.requestId,
    traceId: req.traceId,
    method: req.method,
    path: req.path
  }, "request failed");

  res.status(statusCode).json({
    code: statusCode === 500 ? "INTERNAL_ERROR" : error.code,
    message: statusCode === 500
      ? "Internal server error"
      : error.expose
        ? error.message
        : "Request failed",
    details: error.details,
    requestId: req.requestId
  });
});`
        }
      ]
    },
    {
      id: 70,
      section: "Senior Redis and Security",
      title: "Redis Distributed Rate Limiting - Real-Time API Protection",
      note: [
        {
          definition: `Rate limiting controls request or action volume. A local in-process limiter protects only one Node.js replica. A distributed Redis limiter ensures all replicas share one quota and is commonly implemented with fixed windows, sliding logs, sliding counters, or token buckets.`,
          interview: `Interview follow-up: "Do not key only by IP. Key login attempts by account and IP, and general API limits by tenant/user. Use a Lua script or Redis atomic primitives so check-and-increment is one operation. Return Retry-After and remaining quota. Redis failure should be fail-open or fail-closed based on security and business policy; document the choice."`,
          text1: `<b>Real login abuse scenario</b>
          <br/>A bot sends passwords for a real user from 500 IPs. An IP-only limit does not stop it. Apply account-based login limits plus IP limits. A correct login should reset only the account failure counter; it must not allow bypassing the IP bot threshold.
          <br/><br/><b>Design options</b>
          <br/>• Fixed window: simple, but can allow a burst at the boundary
          <br/>• Sliding log: precise, but uses more memory
          <br/>• Sliding counter: lower memory and less boundary abuse
          <br/>• Token bucket: supports sustained and burst rate models
          <br/><br/><b>Production behavior</b>
          <br/>• 429 Too Many Requests
          <br/>• <code>Retry-After</code> response header
          <br/>• <code>X-RateLimit-Limit</code>, <code>Remaining</code>, and <code>Reset</code>
          <br/>• Metrics for blocked requests
          <br/>• Separate endpoints and identities
          <br/>• Redis cluster/HA with bounded client timeouts
          <br/><br/><b>Redis failure policy</b>
          <br/>For login and payment, fail closed or activate a stricter local safeguard. For public marketing pages, fail open may be acceptable. Never block a Redis outage as if it were the request's normal application latency.`,
          code1: `// --------------- Ex1 : atomic sliding-window Lua script ----------------
const slideWindowScript = \`
local key = KEYS[1]
local now = tonumber(ARGV[1])
local windowStart = tonumber(ARGV[2])
local limit = tonumber(ARGV[3])
local ttl = tonumber(ARGV[4])
local member = ARGV[5]

redis.call("ZREMRANGEBYSCORE", key, "-inf", windowStart)
local count = redis.call("ZCARD", key)

if count >= limit then
  return {0, count}
end

redis.call("ZADD", key, now, member)
redis.call("EXPIRE", key, ttl)
return {1, count + 1}
\`;

// --------------- Ex2 : account and IP limiter ----------------
async function checkLoginLimit({ accountId, ip }) {
  const now = Date.now();
  const windowStart = now - 15 * 60 * 1000;
  const accountKey = \`login:account:\${accountId}\`;
  const ipKey = \`login:ip:\${ip}\`;

  const [accountAllowed, ipAllowed] = await Promise.all([
    redis.eval(slideWindowScript, {
      keys: [accountKey],
      arguments: [String(now), String(windowStart), "5", "900", crypto.randomUUID()]
    }),
    redis.eval(slideWindowScript, {
      keys: [ipKey],
      arguments: [String(now), String(now - 60_000), "20", "60", crypto.randomUUID()]
    })
  ]);

  return accountAllowed[0] === 1 && ipAllowed[0] === 1;
}

// --------------- Ex3 : Express middleware ----------------
app.post("/auth/login", async (req, res, next) => {
  try {
    const allowed = await checkLoginLimit({
      accountId: normalizeEmail(req.body.email),
      ip: req.ip
    });

    if (!allowed) {
      res.setHeader("Retry-After", "900");
      return res.status(429).json({
        code: "RATE_LIMITED",
        message: "Too many login attempts",
        requestId: req.requestId
      });
    }

    next();
  } catch (error) {
    // Security-sensitive endpoint: fail closed or invoke local circuit policy.
    next(new AppError(503, "SECURITY_SERVICE_UNAVAILABLE",
      "Login service unavailable"));
  }
});

// --------------- Ex4 : general tenant API quota ----------------
async function tenantRequestLimit(req) {
  const window = Math.floor(Date.now() / 60_000);
  const key = \`api-limit:\${req.tenant.id}: \${window}\`;

  const count = await redis.incr(key);
  if (count === 1) await redis.expire(key, 65);

  if (count > req.tenant.plan.requestLimitPerMinute) {
    return false;
  }
  return true;
}`
        }
      ]
    },
    {
      id: 71,
      section: "Senior Security and SaaS",
      title: "Multi-Tenancy and Object-Level Authorization - Real-Time Rules",
      note: [
        {
          definition: `Multi-tenancy isolates tenants that share infrastructure. Object-level authorization verifies that the authenticated user may access this exact object. A tenant role or login session alone is insufficient: every read, update, delete, cache lookup, queue job, and export must verify both tenant membership and object ownership/permission.`,
          interview: `Example answer: "In a SaaS order portal, tenantId is a mandatory boundary. Authentication proves the user; tenant middleware proves active membership and loads the role; authorization verifies permissions such as orders.read or orders.refund; and the repository query includes tenantId and resource ID. I test cross-tenant access for every endpoint, because URL IDs are not secrets."`,
          text1: `<b>Real attack scenario</b>
          <br/>Tenant A user changes <code>/api/orders/65abc</code> to Tenant B's order ID. If the repository query is only <code>findById(orderId)</code>, the user can read or update Tenant B's order. This is IDOR/BOLA.
          <br/><br/><b>Defensive chain</b>
          <br/>1. Verify access token signature, issuer, audience, expiration, and session revocation.
          <br/>2. Read tenant ID from a server-controlled tenant context or signed membership, not a public JSON field.
          <br/>3. Verify active membership and role.
          <br/>4. Verify resource-level permission.
          <br/>5. Include tenant ID in every Mongo query.
          <br/>6. Include tenant ID in indexes, Redis keys, Object Storage paths, queue payload keys, and logs.
          <br/><br/><b>Authorization versus filtering</b>
          <br/>Filtering a list may hide unauthorized records, but mutation and export endpoints need a deny decision. Never rely on UI hiding. Avoid returning generic "exists" differences that reveal information.
          <br/><br/><b>Redis and cache safety</b>
          <br/>A cache key such as <code>order:orderId</code> can leak Tenant B data. Use <code>tenantId:orderId</code>. Authorization context should not be accidentally omitted after a cache hit.
          <br/><br/><b>Multi-tenant MongoDB index rule</b>
          <br/>Put <code>tenantId</code> first in tenant-scoped compound indexes for efficient isolation. Add uniqueness with tenant ID when records such as SKU or invoice number are unique inside a tenant, not globally.
          <br/><br/><b>Interview follow-up</b>
          <br/>A senior engineer should define whether tenant context comes from subdomain, header, membership, or domain URL and explain how it is tested. They should also explain privileged support access and temporary impersonation audit controls.`,
          code1: `// --------------- Ex1 : tenant membership middleware ----------------
async function tenantContext(req, res, next) {
  const tenantId = req.headers["x-tenant-id"];
  if (!tenantId) {
    return res.status(400).json({ code: "TENANT_REQUIRED" });
  }

  const membership = await TenantMembership.findOne({
    tenantId,
    userId: req.user.id,
    active: true
  }).lean();

  if (!membership) {
    return res.status(403).json({ code: "TENANT_FORBIDDEN" });
  }

  req.tenant = Object.freeze({
    id: tenantId,
    role: membership.role
  });
  next();
}

// --------------- Ex2 : server-side permission ----------------
async function requirePermission(permission) {
  return (req, res, next) => {
    if (!req.tenant.permissions.includes(permission)) {
      return res.status(403).json({ code: "PERMISSION_DENIED" });
    }
    next();
  };
}

// --------------- Ex3 : object-level update ----------------
app.patch(
  "/api/v1/orders/:orderId",
  authenticate,
  tenantContext,
  requirePermission("orders.update"),
  asyncRoute(async (req, res) => {
    const order = await Order.findOneAndUpdate(
      {
        _id: req.params.orderId,
        tenantId: req.tenant.id
      },
      { $set: req.validatedBody },
      { new: true, runValidators: true }
    ).lean();

    if (!order) {
      throw new NotFoundError("Order not found");
    }

    await redis.del(\`tenant:\${req.tenant.id}:order:\${order._id}\`);
    res.json(order);
  })
);

// --------------- Ex4 : tenant-aware model indexes ----------------
orderSchema.index({ tenantId: 1, status: 1, createdAt: -1 });
orderSchema.index(
  { tenantId: 1, externalOrderNumber: 1 },
  { unique: true }
);

// --------------- Ex5 : tenant-aware cache key ----------------
const cacheKey = \`tenant:\${tenantId}:order:\${orderId}\`;`
        }
      ]
    },
    {
      id: 72,
      section: "Senior MongoDB",
      title: "Indexes, Explain, Aggregation, Cursor Pagination and Bulk Writes",
      note: [
        {
          definition: `MongoDB performance depends on access patterns. Indexes support selective filtering and ordered reads. Aggregation processes documents server-side. Cursor pagination uses a stable sort tuple instead of skip/offset. Bulk writes reduce round trips but require per-operation error handling.`,
          interview: `Give a practical answer: "For an order search we need tenant equality, status equality, createdAt range, and descending createdAt sort. We create <tenantId,status,createdAt>. For pagination we sort by createdAt and _id and persist the last tuple in an opaque signed cursor. For a monthly report we match tenant/status/date first, project only needed fields, then $group and $sort. For imports we batch independent upserts with tenant plus SKU and process unordered bulk-write failures."`,
          text1: `<b>Index scenario</b>
          <br/>Query:
          <br/><code>{ tenantId: "A", status: "PAID", createdAt: { $gte: thirtyDaysAgo } }</code>
          <br/>Then sort by <code>createdAt: -1</code>.
          <br/>Index:
          <br/><code>{ tenantId: 1, status: 1, createdAt: -1 }</code>
          <br/><br/>This follows equality-equality-range/sort. It avoids tenantA scanning every status and avoids an in-memory sort.
          <br/><br/><b>Explain plan signs</b>
          <br/>• COLLSCAN: collection scan
          <br/>• IXSCAN: index scan
          <br/>• SORT_KEY_GENERATOR: Mongo may need in-memory sorting
          <br/>• docsExamined/nReturned ratio: indicates selectivity
          <br/>• keysExamined: too high with low nReturned means poor selectivity
          <br/><br/>Do not judge an index only from query latency. An extra index slows inserts and updates and uses memory/storage.
          <br/><br/><b>Cursor pagination</b>
          <br/>Offset pagination skips more work as page number grows and can duplicate or miss records under inserts. Cursor pagination uses the last observed sort tuple. If createdAt is not unique, add _id as a tie-breaker.
          <br/><br/><b>Aggregation</b>
          <br/>Place <code>$match</code> early, reduce fields with <code>$project</code>, and avoid <code>$lookup</code> on unbounded collections for interactive APIs. Precompute repeated dashboard reports.
          <br/><br/><b>Bulk writes</b>
          <br/>Use a batch of 500–2,000 operations. Ordered bulk stops at an error. Unordered bulk continues and returns individual errors. Upserts need a stable tenant-scoped key and must be safe for replay.`,
          code1: `// --------------- Ex1 : explain a real order query ----------------
const filter = {
  tenantId: req.tenant.id,
  status: "PAID",
  createdAt: { $gte: thirtyDaysAgo }
};

const explain = await Order.find(filter)
  .sort({ createdAt: -1 })
  .limit(50)
  .explain("executionStats");

console.log(explain.executionStats);

orderSchema.index({ tenantId: 1, status: 1, createdAt: -1 });

// --------------- Ex2 : cursor keyset pagination ----------------
app.get("/api/v1/orders", async (req, res) => {
  const cursor = req.query.cursor
    ? decodeAndVerifyCursor(req.query.cursor)
    : null;

  const filter = { tenantId: req.tenant.id };
  if (cursor) {
    if (cursor.tenantId !== req.tenant.id) {
      throw new AppError(400, "INVALID_CURSOR", "Invalid cursor");
    }
    filter.$or = [
      { createdAt: { $lt: cursor.createdAt } },
      {
        createdAt: cursor.createdAt,
        _id: { $lt: cursor._id }
      }
    ];
  }

  const limit = Math.min(Number(req.query.limit || 25), 100);
  const rows = await Order.find(filter)
    .sort({ createdAt: -1, _id: -1 })
    .limit(limit + 1)
    .lean();

  const hasMore = rows.length > limit;
  if (hasMore) rows.pop();

  res.json({
    items: rows,
    nextCursor: hasMore
      ? encodeCursor({
          tenantId: req.tenant.id,
          createdAt: rows.at(-1).createdAt,
          _id: rows.at(-1)._id
        })
      : null
  });
});

// --------------- Ex3 : monthly aggregation ----------------
const monthlyRevenue = await Order.aggregate([
  {
    $match: {
      tenantId: req.tenant.id,
      status: "PAID",
      createdAt: { $gte: startDate, $lt: endDate }
    }
  },
  { $project: { total: 1, createdAt: 1 } },
  {
    $group: {
      _id: {
        year: { $year: "$createdAt" },
        month: { $month: "$createdAt" }
      },
      revenue: { $sum: "$total" },
      orders: { $sum: 1 }
    }
  },
  { $sort: { "_id.year": 1, "_id.month": 1 } }
], { allowDiskUse: true, maxTimeMS: 10_000 });

// --------------- Ex4 : safe bulk import ----------------
async function importProductBatch(tenantId, rows) {
  const operations = rows.map((row) => ({
    updateOne: {
      filter: { tenantId, sku: row.sku },
      update: {
        $set: {
          name: row.name,
          price: row.price,
          updatedAt: new Date()
        },
        $setOnInsert: { tenantId, sku: row.sku }
      },
      upsert: true
    }
  }));

  const result = await Product.bulkWrite(operations, {
    ordered: false,
    retryWrites: true
  });

  return {
    matched: result.matchedCount,
    modified: result.modifiedCount,
    upserted: result.upsertedCount,
    writeErrors: result.getWriteErrors()
  };
}`
        }
      ]
    },
    {
      id: 73,
      section: "Senior MongoDB Reliability",
      title: "Change Streams, Resume Tokens and MongoDB Connection Pools",
      note: [
        {
          definition: `A MongoDB Change Stream observes collection/database changes. A resume token allows a consumer to continue after restart. A connection pool maintains reusable sockets. Change Streams are useful for projections and cache invalidation; a durable transactional outbox is usually required for mandatory external side effects.`,
          interview: `Senior answer: "I create one MongoClient and one pool for the process, set server selection and operation timeouts, and monitor pool wait queues. A Change Stream listener stores resume tokens durably and replays missed work from a reconciliation source. I do not use Change Streams as the only delivery mechanism for payment or email; I use a transactionally committed outbox and retrying publisher."`,
          text1: `<b>Real Change Stream scenario</b>
          <br/>An order status changes in MongoDB. The API reads the cache and expects a new status. The Change Stream removes <code>tenantId/orderId</code> cache data and publishes an internal event. If the listener restarts, it resumes after the last durable token.
          <br/><br/><b>Important limitations</b>
          <br/>• Change Streams can observe changes but do not guarantee exactly-once delivery
          <br/>• Resume token or change history may expire
          <br/>• Watchers are separate consumers
          <br/>• Reconciliation is needed after an outage
          <br/>• Sensitive documents must not be sent to public WebSocket users
          <br/><br/><b>Connection pool scenario</b>
          <br/>Suppose 500 concurrent requests and maxPoolSize 10. Only ten Mongo operations start simultaneously; the other 490 may wait. If waitQueueTimeoutMS is 30 seconds, latency becomes a queue. Use realistic pool size, operation timeout, query optimization, and bounded concurrency. Do not set a huge pool and call it tuning.
          <br/><br/><b>Read/write concerns</b>
          <br/>Critical orders use majority write concern and primary reads. Analytics may use secondary-preferred. Stale secondary reads must be a documented and safe choice.`,
          code1: `// --------------- Ex1 : process-level MongoClient ----------------
import { MongoClient } from "mongodb";

const mongo = new MongoClient(process.env.MONGO_URI, {
  maxPoolSize: 30,
  minPoolSize: 5,
  maxConnecting: 10,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 20000,
  waitQueueTimeoutMS: 5000,
  retryWrites: true,
  retryReads: true
});

await mongo.connect();

// Create only once, then share db/collection references.
const db = mongo.db("commerce");
const orders = db.collection("orders");

// --------------- Ex2 : bounded critical write ----------------
await orders.updateOne(
  { _id: orderId, tenantId },
  { $set: { status: "PAID", paidAt: new Date() } },
  {
    writeConcern: { w: "majority", j: true },
    maxTimeMS: 5000,
    retryWrites: true
  }
);

// --------------- Ex3 : change stream resume loop ----------------
async function watchOrders() {
  const pipeline = [
    {
      $match: {
        operationType: { $in: ["insert", "update", "replace"] },
        "fullDocument.status": { $in: ["PAID", "SHIPPED", "CANCELLED"] }
      }
    }
  ];

  const resumeToken = await ResumeStore.read("orders");
  const stream = db.collection("orders").watch(
    pipeline,
    resumeToken ? { resumeAfter: resumeToken } : {}
  );

  stream.on("change", async (change) => {
    const tenantId = change.fullDocument?.tenantId;
    const orderId = String(change.documentKey._id);

    await redis.del(\`tenant:\${tenantId}:order:\${orderId}\`);
    await domainEventPublisher.publish("order.statusChanged", {
      tenantId,
      orderId,
      status: change.fullDocument?.status,
      sequence: change._id
    });

    await ResumeStore.save("orders", change._id);
  });

  stream.on("error", (error) => {
    logger.error({ error }, "Change stream failed");
    setTimeout(watchOrders, 3000);
  });
}

// --------------- Ex4 : reconciliation after restart ----------------
async function reconcileRecentlyChangedOrders() {
  const since = await RecoveryState.read("order-cache");
  const cursor = orders.find({
    updatedAt: { $gte: since }
  }).limit(5000);

  for await (const order of cursor) {
    await redis.del(\`tenant:\${order.tenantId}:order:\${order._id}\`);
  }
}`
        }
      ]
    },
    {
      id: 74,
      section: "Senior Database Migration",
      title: "MongoDB Schema Migration and Backward Compatibility",
      note: [
        {
          definition: `MongoDB is schemaless at the storage level, but application documents still have an implicit schema. A live migration should add or change fields without breaking old replicas, new replicas, batch workers, and rollback.`,
          interview: `Example rollout: "We need to split <code>address</code> into <code>shippingAddress</code>. First, deploy version one that reads both forms and writes the new form. Then migrate old documents in bounded batches and verify counts. Deploy strict validation only after all active application versions support the new shape. Remove old-field compatibility after rollback and observability windows close."`,
          text1: `<b>Real migration example</b>
          <br/>Old document:
          <br/><code>{ name, address: "12 Main St", schemaVersion: 1 }</code>
          <br/>New document:
          <br/><code>{ name, shippingAddress: { street: "12 Main St" }, schemaVersion: 2 }</code>
          <br/><br/><b>Expand/contract rollout</b>
          <br/>1. Expand: add new field while keeping old field
          <br/>2. Deploy dual-read/dual-write application versions
          <br/>3. Backfill old records in bounded batches
          <br/>4. Monitor migrated and failed records
          <br/>5. Switch reads to the new field
          <br/>6. Contract: remove old field and compatibility code
          <br/><br/><b>Do not do this</b>
          <br/>• Update millions of documents in a deployment startup hook
          <br/>• Use JavaScript application code for an infinite migration with no checkpoint
          <br/>• Change the field and remove fallback in the same deployment
          <br/>• Run strict validation before old replicas stop writing
          <br/><br/><b>Migration safety</b>
          <br/>Every batch update includes a condition requiring <code>schemaVersion &lt; 2</code> or <code>newField exists false</code>. Use bulkWrite, monitor errors, resume by last processed ID, and support rollback by keeping old data until confirmed.`,
          code1: `// --------------- Ex1 : dual-read Mongoose schema ----------------
const customerSchema = new mongoose.Schema({
  name: String,
  address: String,
  shippingAddress: {
    street: String,
    city: String,
    postalCode: String
  },
  schemaVersion: { type: Number, default: 2 }
});

function readShippingAddress(customer) {
  if (customer.shippingAddress?.street) {
    return customer.shippingAddress;
  }

  // Legacy fallback while old documents and replicas remain.
  return { street: customer.address || "", city: "", postalCode: "" };
}

// --------------- Ex2 : bounded, resumable migration ----------------
async function migrateCustomerAddresses({ batchSize = 500 } = {}) {
  while (true) {
    const customers = await Customer.find({
      schemaVersion: { $lt: 2 },
      shippingAddress: { $exists: false }
    })
      .sort({ _id: 1 })
      .limit(batchSize)
      .lean();

    if (customers.length === 0) return;

    const operations = customers.map((customer) => ({
      updateOne: {
        filter: {
          _id: customer._id,
          schemaVersion: { $lt: 2 }
        },
        update: {
          $set: {
            shippingAddress: {
              street: customer.address || "",
              city: "",
              postalCode: ""
            },
            schemaVersion: 2
          }
        }
      }
    }));

    const result = await Customer.bulkWrite(operations, { ordered: false });
    console.log({
      processed: result.modifiedCount,
      writeErrors: result.getWriteErrors().length
    });

    await MigrationCheckpoint.save({
      name: "customer-address-v2",
      lastId: customers.at(-1)._id
    });
  }
}

// --------------- Ex3 : versioned write ----------------
async function updateShippingAddress(customerId, tenantId, address) {
  return Customer.findOneAndUpdate(
    { _id: customerId, tenantId },
    {
      $set: {
        shippingAddress: address,
        schemaVersion: 2
      }
    },
    { runValidators: true, new: true }
  );
}`
        }
      ]
    },
    {
      id: 75,
      section: "Senior MERN Checkout",
      title: "Idempotency, MongoDB Transactions and Transactional Outbox",
      note: [
        {
          definition: `Checkout requires atomic inventory/order writes, a unique idempotency key, a payment call that can be retried safely, and an outbox record committed with business state. Transactional outbox prevents an order commit from being lost before an event is published. It does not guarantee external delivery exactly once; consumers must deduplicate.`,
          interview: `Walk-through: "The browser sends an Idempotency-Key. Express validates it and uses the server to load cart prices and stock. MongoDB atomically reserves inventory and creates PENDING_PAYMENT plus an idempotency result and outbox event. It calls the payment provider with the order ID and same payment idempotency key. The provider result is reconciled; a webhook is deduplicated by event ID. A worker publishes outbox records and marks delivery only after broker acknowledgement."`,
          text1: `<b>Step 1: client retries</b>
          <br/>The browser can retry after a 500 or timeout. The server stores a hash of the tenant, route, and body. A repeated key with the same hash returns the original order result. A repeated key with a different body returns 409 <code>IDEMPOTENCY_CONFLICT</code>.
          <br/><br/><b>Step 2: server validates</b>
          <br/>Load cart and catalog from MongoDB. Never trust client prices or quantity. Validate stock and order total.
          <br/><br/><b>Step 3: atomic database write</b>
          <br/>Reserve inventory, create pending order, store idempotency result, and insert outbox event in one MongoDB transaction. Keep the transaction short.
          <br/><br/><b>Step 4: external payment</b>
          <br/>Call the provider with an independent idempotency key. It may succeed while the response is lost. Reconciliation and webhooks determine final state.
          <br/><br/><b>Step 5: publish</b>
          <br/>A publisher selects unprocessed outbox records, publishes them in order, and updates delivered status. Consumers store event IDs and are idempotent.
          <br/><br/><b>Failure matrix</b>
          <br/>• Stock conflict: 409, no order
          <br/>• Price changed: 409, refresh cart
          <br/>• Payment timeout: 202 PENDING_PAYMENT, reconciliation job
          <br/>• Payment confirmed: PAID after webhook
          <br/>• Webhook duplicate: return success without second action
          <br/>• Outbox publish retry: existing event ID reused
          <br/><br/><b>Exactly once versus at least once</b>
          <br/>A distributed system normally provides at least once delivery. "Exactly once" requires deduplication and an inbox/outbox or idempotent external provider.`,
          code1: `// --------------- Ex1 : idempotent checkout transaction ----------------
async function placeOrder(command) {
  const session = await mongoose.startSession();

  try {
    return await session.withTransaction(async () => {
      const requestHash = createHash("sha256")
        .update(JSON.stringify({
          tenantId: command.tenantId,
          cartId: command.cartId,
          paymentMethodId: command.paymentMethodId
        }))
        .digest("hex");

      const existing = await IdempotencyRequest.findOne({
        tenantId: command.tenantId,
        key: command.idempotencyKey
      }).session(session);

      if (existing) {
        if (existing.requestHash !== requestHash) {
          throw new AppError(409, "IDEMPOTENCY_CONFLICT",
            "Key was used with a different request");
        }
        return existing.result;
      }

      await reserveInventory(command, session);

      const order = await Order.create([{
        tenantId: command.tenantId,
        userId: command.userId,
        items: command.serverItems,
        total: command.serverTotal,
        status: "PENDING_PAYMENT"
      }], { session });

      await IdempotencyRequest.create([{
        tenantId: command.tenantId,
        key: command.idempotencyKey,
        requestHash,
        result: {
          orderId: String(order[0]._id),
          status: "PENDING_PAYMENT"
        }
      }], { session });

      await Outbox.create([{
        eventId: crypto.randomUUID(),
        eventType: "order.pending",
        aggregateId: String(order[0]._id),
        payload: {
          tenantId: command.tenantId,
          orderId: String(order[0]._id),
          total: command.serverTotal
        },
        publishedAt: null
      }], { session });

      return {
        orderId: String(order[0]._id),
        status: "PENDING_PAYMENT"
      };
    });
  } finally {
    await session.endSession();
  }
}

// --------------- Ex2 : provider call is independently idempotent ----------------
async function authorizePayment(order) {
  try {
    return await paymentProvider.charge({
      amount: order.total,
      currency: "USD",
      idempotencyKey: \`payment: \${order.tenantId}: \${order.id}\`,
      timeoutMs: 8000
    });
  } catch (error) {
    await reconciliationQueue.add("payment.reconcile", {
      tenantId: order.tenantId,
      orderId: order.id
    }, { jobId: \`reconcile: \${order.id}\` });
    return { status: "UNKNOWN" };
  }
}

// --------------- Ex3 : outbox publisher ----------------
async function publishOutboxBatch() {
  const events = await Outbox.find({
    publishedAt: null,
    attempts: { $lt: 10 }
  }).sort({ createdAt: 1 }).limit(100);

  for (const event of events) {
    await broker.publish(event.eventType, event.payload, {
      messageId: event.eventId
    });

    await Outbox.updateOne(
      { _id: event._id, publishedAt: null },
      { $set: { publishedAt: new Date() } }
    );
  }
}

// --------------- Ex4 : webhook inbox/deduplication ----------------
async function handlePaymentWebhook(event) {
  const inbox = await Inbox.findOneAndUpdate(
    { providerEventId: event.id },
    { $setOnInsert: { state: "processing" } },
    { upsert: true, new: true }
  );

  if (inbox.alreadyExists) return { duplicate: true };

  await applyPaymentResult(event);
  await Inbox.updateOne(
    { providerEventId: event.id },
    { $set: { state: "processed" } }
  );
}`
        }
      ]
    },
    {
      id: 76,
      section: "Senior Real-Time Architecture",
      title: "WebSocket Authentication and Cross-Instance Scaling",
      note: [
        {
          definition: `WebSockets provide a persistent bidirectional channel after an HTTP upgrade. Socket.IO adds reconnection, acknowledgments, rooms, namespaces, and adapters. Stateless HTTP APIs scale with replicas; Socket.IO replicas need shared fan-out and durable reconciliation because one socket belongs to one process.`,
          interview: `Answer: "The browser sends a short-lived token in the Socket.IO handshake. The server verifies identity and stores principal data on the socket, but room membership requires an authorization check against tenant and resource. We attach a Redis adapter for cross-process delivery. The order service writes a durable event or outbox; all replicas receive it and emit to authorized rooms. The client reconnects, requests missed events, and reconciles REST state."`,
          text1: `<b>Real order-tracking scenario</b>
          <br/>1. User is on Node replica 1.
          <br/>2. Browser joins <code>order:orderId</code> after tenant/resource authorization.
          <br/>3. Checkout is processed on replica 2.
          <br/>4. Order status changes in MongoDB.
          <br/>5. Outbox publisher emits event through Redis broker.
          <br/>6. Replica 1 receives it through the Socket.IO Redis adapter and emits to local sockets.
          <br/><br/><b>Security rules</b>
          <br/>• Authentication occurs at handshake
          <br/>• Authorization occurs for join and every sensitive command
          <br/>• Room membership is not a database authorization boundary
          <br/>• Socket payload size is bounded
          <br/>• Commands are rate limited
          <br/>• Tokens are validated, not trusted merely because they existed at connection time
          <br/><br/><b>Reconnect handling</b>
          <br/>WebSocket reconnects do not automatically recover all missed business events. Add sequence numbers or last-event IDs and reconcile by REST API or a replay endpoint.
          <br/><br/><b>Scaling</b>
          <br/>Use sticky sessions if needed by a transport, but do not make business state sticky. Shared broker/adapter fan-out should deliver to every replica. Redis Pub/Sub may be suitable for ephemeral fan-out; use Redis Streams or Kafka/RabbitMQ for durable event handling.`,
          code1: `// --------------- Ex1 : handshake authentication ----------------
import { Server } from "socket.io";
import { createAdapter } from "@socket.io/redis-adapter";

const io = new Server(httpServer, {
  cors: { origin: ["https://app.example.com"], credentials: true },
  maxHttpBufferSize: 10_000,
  pingTimeout: 20_000
});

io.adapter(createAdapter(pubRedis, subRedis));

io.use(async (socket, next) => {
  try {
    const token = socket.handshake.auth.accessToken;
    socket.user = await verifyAccessToken(token);
    next();
  } catch (error) {
    next(new Error("Unauthorized"));
  }
});

// --------------- Ex2 : authorize room join ----------------
io.on("connection", (socket) => {
  socket.on("order:subscribe", async ({ orderId }, ack) => {
    const order = await Order.findOne({
      _id: orderId,
      tenantId: socket.user.tenantId
    }).select("_id").lean();

    if (!order) {
      return ack({ ok: false, code: "FORBIDDEN" });
    }

    await socket.join(\`tenant:\${socket.user.tenantId}:order:\${orderId}\`);

    const missedFrom = socket.handshake.auth.lastSequence || 0;
    ack({
      ok: true,
      lastSequence: await EventSequence.read(orderId),
      missedEvents: await EventStore.findAfter(orderId, missedFrom)
    });
  });
});

// --------------- Ex3 : publish domain event ----------------
async function publishStatusChanged(event) {
  await broker.publish("order.statusChanged", event, {
    messageId: event.eventId
  });

  // The Redis Socket.IO adapter distributes this to replicas.
  io.to(\`tenant:\${event.tenantId}:order:\${event.orderId}\`)
    .emit("order.statusChanged", {
      eventId: event.eventId,
      sequence: event.sequence,
      status: event.status,
      updatedAt: event.updatedAt
    });
}

// --------------- Ex4 : client reconnection reconciliation ----------------
socket.on("connect", () => {
  socket.emit("order:subscribe", {
    orderId
  }, async ({ ok, missedEvents, lastSequence }) => {
    if (!ok) return;
    applyEvents(missedEvents);
    saveSequence(lastSequence);

    // REST reconciliation is the source of truth.
    const freshOrder = await fetch(\`/api/v1/orders/\${orderId}\`);
  });
});`
        }
      ]
    },
    {
      id: 77,
      section: "Senior Interview Preparation",
      title: "Trade-Off Questions: Node, Express and MongoDB",
      note: [
        {
          definition: `Senior interviews test decision quality, not memorized definitions. A strong answer states requirements, options, trade-offs, failure modes, observability, and a rollback or operational plan.`,
          interview: `Use this format: "Problem, constraints, options, selected approach, why, what we measure, how it fails, and rollback." For Node runtime, discuss event loop/worker/queue. For Express, discuss middleware and error boundaries. For MongoDB, discuss access patterns, indexes, consistency, and transactions. For caching, discuss TTL and stampede. For real-time systems, discuss WebSocket state and reconnection.`,
          text1: `<b>Likely senior questions</b>
          <br/>• Why is Node.js fast despite one JavaScript thread?
          <br/>• What does libuv do that V8 does not?
          <br/>• What happens to <code>fs.readFile</code>, a Mongo query, and <code>crypto.pbkdf2</code>?
          <br/>• Why does cluster not fix a blocked event loop?
          <br/>• How would you find and prevent event-loop starvation?
          <br/>• Why can a Promise be microtask and an I/O callback macrotask?
          <br/>• What is the difference between retry, backoff, timeout, bulkhead, and circuit breaker?
          <br/>• How do you secure SSRF, CORS, JWT, cookies, headers, and file uploads?
          <br/>• How would you prevent duplicate payments and webhook events?
          <br/>• How would you paginate 10 million orders?
          <br/>• Why does MongoDB need compound indexes in ESR order?
          <br/>• How would you migrate MongoDB fields with rolling deployments?
          <br/>• When is Change Stream not enough?
          <br/>• How would you scale Socket.IO across replicas?
          <br/>• How would you design graceful shutdown and dependency health?
          <br/><br/><b>Answer example: high Node latency</b>
          <br/>Measure P99 event-loop delay, CPU, GC, Mongo pool wait, Redis latency, OS sockets, and outbound HTTP timeout. If CPU is high, profile and move heavy work to workers/queue. If pool wait is high, reduce concurrency or pool misuse. If DB latency is high, inspect queries and indexes. If Redis is unavailable, use the documented fail policy.
          <br/><br/><b>Answer example: MongoDB aggregation</b>
          <br/>Move the <code>$match</code> first, use a tenant/status/date index, project only needed fields, set maxTimeMS, and precompute heavy report periods. Do not aggregate live payment records interactively if the workload is unbounded.
          <br/><br/><b>Answer example: microservices</b>
          <br/>A modular monolith is usually the first production choice. Split by business capability only when independent deployment, scaling, ownership, or availability justify distributed consistency and operations. An API Gateway does not solve database ownership or distributed transactions.
          <br/><br/><b>Red flags to avoid</b>
          <br/>• <code>UV_THREADPOOL_SIZE</code> fixes every slow API
          <br/>• Cluster fixes CPU inside one request
          <br/>• Redis cache is the source of truth
          <br/>• JWT in localStorage is always safe
          <br/>• MongoDB transactions make every workflow ACID
          <br/>• Outbox means exactly once
          <br/>• Socket room membership is authorization
          <br/>• <code>skip()</code> is good pagination
          <br/>• More indexes improve every query
          <br/>• Migrations can stop traffic and update millions of records safely
          <br/><br/><b>Whiteboard architecture: checkout</b>
          <br/>React -> API Gateway/Express -> order service -> MongoDB -> payment provider
          <br/>MongoDB transaction: inventory, order, idempotency, outbox
          <br/>Outbox publisher -> broker -> invoice, email, shipping consumers
          <br/>Redis: cache, rate limit, socket adapter
          <br/>Mongo Change Stream: cache/reconciliation, not primary mandatory delivery
          <br/>Observability: request ID, trace ID, metrics, logs, queue lag, P99 latency`,
          code1: `// --------------- Ex1 : interview-ready timeout and retry policy ----------------
async function callPayment(payload) {
  return retry(
    () => fetch("https://payments.internal/charges", {
      method: "POST",
      headers: {
        "Idempotency-Key": \`payment: \${payload.orderId}\`,
        "X-Trace-Id": payload.traceId
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000)
    }),
    {
      attempts: 3,
      retryStatuses: new Set([429, 502, 503, 504]),
      backoff: "exponential-with-jitter"
    }
  );
}

// --------------- Ex2 : safe senior health-check policy ----------------
app.get("/health/live", (req, res) => {
  res.json({ status: "alive" });
});

app.get("/health/ready", async (req, res) => {
  const mongoReady = await checkMongoWithin(500);
  const redisReady = await checkRedisWithin(500);

  res.status(mongoReady ? 200 : 503).json({
    status: mongoReady && redisReady ? "ready" : "not-ready",
    mongo: mongoReady,
    redis: redisReady
  });
});

// --------------- Ex3 : final senior answer structure ----------------
// 1. Requirement and SLO
// 2. Threat model and data ownership
// 3. Proposed architecture
// 4. API and data model
// 5. Consistency and idempotency
// 6. Indexes and cache
// 7. Failure and retry behavior
// 8. Security
// 9. Observability
// 10. Rollout, rollback, and load testing`
        }
      ]
    },
    {
      id: 78,
      section: "Senior Interview Questions",
      title: "1. How would you troubleshoot an API whose P99 latency suddenly increased?",
      note: [
        {
          definition: `A senior answer separates end-user latency into queue wait, application CPU, event-loop delay, database wait, cache wait, outbound dependency wait, garbage collection, and network/connection limits.`,
          interview: `Use the METRICS method:
<br/>1. Define the endpoint and baseline.
<br/>2. Compare deploy, traffic, payload, region, tenant, and tenant-plan dimensions.
<br/>3. Measure P50/P95/P99, throughput, errors, saturation, and dependencies.
<br/>4. Trace one slow request.
<br/>5. Identify whether time is spent in JS, MongoDB, Redis, payment, DNS, queue, or the OS.
<br/>6. Mitigate, then verify.
<br/><br/>Real example: P99 became 8 seconds after a release. A 3-second Mongo query was missing an index, 1,000 slow requests consumed the 30 Mongo connections, and all later requests waited 5 seconds. Fix query/index first, then limit concurrency and set operation timeout.`,
          text1: `<b>Red flags</b>
          <br/>• Measuring average latency instead of P95/P99
          <br/>• Adding more replicas without measuring saturation
          <br/>• Increasing database pool size when the database is the bottleneck
          <br/>• Retrying every timeout instead of using retry budget
          <br/>• Calling Redis, MongoDB, and payment APIs without timeouts`,
          code1: `// --------------- Ex1 : trace an HTTP route ----------------
app.use((req, res, next) => {
  req.requestId = crypto.randomUUID();
  req.startedAt = process.hrtime.bigint();
  res.setHeader("x-request-id", req.requestId);

  res.on("finish", () => {
    const ms = Number(process.hrtime.bigint() - req.startedAt) / 1e6;
    logger.info({
      event: "http.request",
      requestId: req.requestId,
      tenantId: req.tenant?.id,
      method: req.method,
      path: req.route?.path || req.path,
      statusCode: res.statusCode,
      durationMs: Number(ms.toFixed(2)),
      userAgent: req.get("user-agent")
    });
  });
  next();
});

// --------------- Ex2 : bounded operation metrics ----------------
async function measure(name, operation) {
  const start = performance.now();
  try {
    const value = await operation();
    metrics.operationDuration.observe({ name, status: "success" },
      performance.now() - start);
    return value;
  } catch (error) {
    metrics.operationDuration.observe({ name, status: "error" },
      performance.now() - start);
    throw error;
  }
}

// --------------- Ex3 : enforce database timeout ----------------
const orders = await measure("mongo.orders", () =>
  Order.find({
    tenantId,
    status: "PAID"
  })
    .sort({ createdAt: -1 })
    .limit(50)
    .maxTimeMS(1500)
    .lean()
);`
        }
      ]
    },
    {
      id: 79,
      section: "",
      title: "2. How do you prevent Node.js event-loop blocking?",
      note: [
        {
          definition: `The event loop is blocked when synchronous JavaScript or a callback monopolizes the main thread. This delays timers, I/O callbacks, middleware, health checks, and responses for every user.`,
          interview: `Answer: "I profile CPU and event-loop delay. For CPU-heavy work I use a bounded worker pool or queue, for large I/O I use streams and backpressure, and for blocking APIs I replace synchronous fs/crypto calls. I also enforce payload limits and bounded concurrency. Cluster is used for CPU isolation and throughput, not as a patch for expensive synchronous logic."`,
          text1: `<b>Real-time example</b>
          <br/>An export endpoint loops through 200,000 order objects using <code>JSON.stringify()</code> and synchronous compression. P99 for every checkout request increases. The export is moved to a queue; workers stream CSV to object storage and notify the user when complete.`,
          code1: `// --------------- Ex1 : bad synchronous work ----------------
app.get("/bad-export", (req, res) => {
  const csv = ordersFromMemory
    .map((order) => toCsv(order))
    .join("\\n"); // blocks the main thread
  res.send(csv);
});

// --------------- Ex2 : good queue and stream flow ----------------
app.post("/api/v1/exports", async (req, res, next) => {
  try {
    const exportJob = await exportQueue.add("order-export", {
      tenantId: req.tenant.id,
      requestedBy: req.user.id,
      filters: req.validatedBody
    }, {
      jobId: \`export:\${req.tenant.id}: \${crypto.randomUUID()}\`,
      removeOnComplete: 100,
      removeOnFail: 100
    });

    res.status(202).json({
      jobId: exportJob.id,
      statusUrl: \`/api/v1/exports/\${exportJob.id}\`
    });
  } catch (error) {
    next(error);
  }
});

// --------------- Ex3 : monitor event-loop delay ----------------
const histogram = monitorEventLoopDelay({ resolution: 20 });
histogram.enable();

setInterval(() => {
  const p99 = histogram.percentile(99) / 1e6;
  metrics.eventLoopDelay.set(p99);

  if (p99 > 100) {
    logger.warn({ p99Ms: p99 }, "Event loop is degraded");
  }
  histogram.reset();
}, 10_000);

// --------------- Ex4 : bounded worker concurrency ----------------
const reportSemaphore = new Semaphore({ max: 4 });

app.post("/reports", async (req, res, next) => {
  await reportSemaphore.acquire();
  try {
    const result = await reportWorkerPool.run(req.validatedBody);
    res.json(result);
  } finally {
    reportSemaphore.release();
  }
});`
        }
      ]
    },
    {
      id: 80,
      section: "",
      title: "3. How would you design a scalable Express API for 100,000 users?",
      note: [
        {
          definition: `Scale begins with requirements: reads/writes, peak QPS, payload, availability, latency, consistency, tenant isolation, and failure objectives. The answer should cover stateless replicas, cache, database, queues, health, observability, and rollout.`,
          interview: `A complete answer:
<br/>• Put Express behind a load balancer.
<br/>• Keep application instances stateless.
<br/>• Store sessions in Redis or HttpOnly cookies.
<br/>• Use one MongoClient pool per process.
<br/>• Index tenant-scoped queries.
<br/>• Cache read-heavy stable data with TTL and invalidation.
<br/>• Move reports/emails/webhooks to queues.
<br/>• Limit and time every external operation.
<br/>• Add health, tracing, metrics, logs, and SLO alerts.
<br/>• Deploy replicas with rolling health checks.
<br/>• Test with realistic peak traffic and failure injection.`,
          text1: `<b>Real architecture</b>
          <br/>CDN -> load balancer -> Express replicas -> MongoDB + Redis
          <br/>Express -> broker/queue -> workers -> object storage/provider
          <br/><br/><b>Stateless rule</b>
          <br/>Do not keep sessions, Socket.IO rooms, scheduled jobs, or locks in local memory unless a replica is explicitly authoritative.
          <br/><br/><b>Database rule</b>
          <br/>Index for actual API access patterns. Use cursor pagination. Apply connection and operation limits. Add read replicas only after primary bottlenecks are measured.`,
          code1: `// --------------- Ex1 : one process-level Mongo/Redis client ----------------
const mongo = new MongoClient(process.env.MONGO_URI, {
  maxPoolSize: 30,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 10000,
  waitQueueTimeoutMS: 3000
});
await mongo.connect();

const redis = createRedisClient({
  url: process.env.REDIS_URL,
  socket: {
    connectTimeout: 3000,
    commandTimeout: 3000
  }
});
await redis.connect();

// --------------- Ex2 : bounded parallel user request limit ----------------
const ingressSemaphore = new Semaphore({ max: 500 });

app.use(async (req, res, next) => {
  if (!await ingressSemaphore.tryAcquire()) {
    res.setHeader("Retry-After", "1");
    return res.status(503).json({ code: "OVERLOADED" });
  }
  res.on("finish", ingressSemaphore.release);
  next();
});

// --------------- Ex3 : cache-aside and stampede lock ----------------
async function getDashboard(tenantId) {
  const key = \`dashboard:\${tenantId}\`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const lockKey = \`lock:\${key}\`;
  const acquired = await redis.set(lockKey, "1", "NX", "EX", 5);
  if (!acquired) return staleDashboardFallback(tenantId);

  try {
    const data = await buildDashboard(tenantId);
    await redis.set(key, JSON.stringify(data), "EX", 300);
    return data;
  } finally {
    await redis.del(lockKey);
  }
}`
        }
      ]
    },
    {
      id: 81,
      section: "",
      title: "4. How do you prevent duplicate payments?",
      note: [
        {
          definition: `Duplicate payments occur when a client retries, a network response is lost, a webhook is replayed, or an application publishes a charge twice. Idempotency requires stable keys and persisted operation results, not just a database unique index.`,
          interview: `Design answer:
<br/>• Generate an order-level idempotency key.
<br/>• Store key, request hash, status, and original provider result.
<br/>• Compare repeated request hash.
<br/>• Send the key to the payment provider.
<br/>• Store provider transaction ID.
<br/>• Deduplicate webhook event IDs in an inbox.
<br/>• Reconcile unknown/timeout states.
<br/>• Never retry a 400 validation or 403 authorization payment without a state change.`,
          text1: `<b>Real scenario</b>
          <br/>A customer clicks Pay twice. Both checkout POST requests reach Express. The idempotency record has one order and one provider charge key. The second request returns the first result. A timeout after provider success causes reconciliation by order/payment ID; the webhook replay updates the inbox once.`,
          code1: `// --------------- Ex1 : application idempotency record ----------------
async function createPayment(command) {
  const requestHash = createHash("sha256")
    .update(JSON.stringify({
      orderId: command.orderId,
      amount: command.amount,
      currency: command.currency,
      paymentMethodId: command.paymentMethodId
    }))
    .digest("hex");

  const existing = await IdempotencyPayment.findOneAndUpdate(
    {
      tenantId: command.tenantId,
      key: \`payment:\${command.orderId}\`
    },
    {
      $setOnInsert: {
        requestHash,
        status: "PROCESSING"
      }
    },
    { upsert: true, new: true, includeResult: "after" }
  );

  if (!existing.lastErrorObject?.upserted) {
    if (existing.requestHash !== requestHash) {
      throw new AppError(409, "IDEMPOTENCY_CONFLICT",
        "Payment key was used for a different request");
    }
    return existing.result;
  }

  return startProviderCharge(command, requestHash);
}

// --------------- Ex2 : provider call ----------------
async function startProviderCharge(command, requestHash) {
  const result = await fetch("https://provider.example/v1/charges", {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + process.env.PAYMENT_KEY,
      "Idempotency-Key": \`payment:\${command.tenantId}: \${command.orderId}\`
    },
    body: JSON.stringify({
      amount: command.amount,
      currency: command.currency,
      paymentMethodId: command.paymentMethodId
    }),
    signal: AbortSignal.timeout(8000)
  }).then((response) => response.json());

  await IdempotencyPayment.updateOne(
    { key: \`payment:\${command.orderId}\`, requestHash },
    {
      $set: {
        status: result.status,
        providerChargeId: result.id,
        result
      }
    }
  );

  return result;
}

// --------------- Ex3 : webhook inbox ----------------
async function handleWebhook(event) {
  const inbox = await PaymentInbox.findOneAndUpdate(
    { providerEventId: event.id },
    { $setOnInsert: { state: "PROCESSING" } },
    { upsert: true, new: true, includeResult: "after" }
  );

  if (!inbox.lastErrorObject?.upserted) {
    return { duplicate: true };
  }

  await applyPaymentEvent(event);
  await PaymentInbox.updateOne(
    { providerEventId: event.id },
    { $set: { state: "PROCESSED" } }
  );
}`
        }
      ]
    },
    {
      id: 82,
      section: "",
      title: "5. SQL versus MongoDB: when would you choose each?",
      note: [
        {
          definition: `Choose by transaction, query, consistency, scalability, schema, reporting, team, and operational requirements rather than trend.`,
          interview: `Answer: "I choose MongoDB for document-shaped, tenant-owned aggregates and high write or flexible read models when access patterns are clear. I choose PostgreSQL for complex joins, strict relational integrity, ad hoc reporting, financial ledgers, or mature transactional constraints. MongoDB can enforce validation and transactions, but that does not make it a relational database without careful modeling."`,
          text1: `<b>Real choice: e-commerce checkout</b>
          <br/>MongoDB is suitable for order documents, catalog snapshots, tenant ownership, and event/outbox workflows. PostgreSQL is suitable for accounting ledger and complex reconciliation requiring constraints and joins.
          <br/><br/><b>Data modeling</b>
          <br/>MongoDB: embed product snapshot and bounded address in each order.
          <br/>MongoDB: reference catalog for live product edits.
          <br/>PostgreSQL: ledger double-entry lines with foreign keys and constraints.
          <br/><br/><b>Interview follow-up</b>
          <br/>Explain that MongoDB supports transactions, but cross-document transactions add complexity and latency. PostgreSQL handles referential integrity and joins naturally but vertical scaling and some replication patterns differ.`,
          code1: `// --------------- Ex1 : MongoDB order snapshot ----------------
const order = await Order.create({
  tenantId,
  userId,
  shippingAddress: {
    line1: address.line1,
    city: address.city,
    postalCode: address.postalCode
  },
  items: cart.items.map((item) => ({
    productId: item.productId,
    name: item.nameSnapshot,
    price: item.priceSnapshot,
    quantity: item.quantity
  })),
  total: serverCalculatedTotal,
  status: "PENDING_PAYMENT"
});

// --------------- Ex2 : relational accounting invariant example ----------------
// PostgreSQL
// BEGIN;
// INSERT INTO ledger_entries(account_id, debit, credit, currency)
// VALUES ('cash', 100, 0, 'USD'),
//        ('revenue', 0, 100, 'USD');
// CHECK (SUM(debit) = SUM(credit));
// COMMIT;

// --------------- Ex3 : MongoDB avoids join for the customer read ----------------
const orderView = await Order.findOne(
  { _id: orderId, tenantId },
  {
    status: 1,
    total: 1,
    items: 1,
    shippingAddress: 1,
    createdAt: 1
  }
).lean();`
        }
      ]
    },
    {
      id: 83,
      section: "",
      title: "6. How do you handle MongoDB transactions correctly?",
      note: [
        {
          definition: `MongoDB transactions provide atomic commit/abort for participating operations. They should be short, retried for transient commit errors, and used only when short multi-document invariants genuinely require them.`,
          interview: `Answer:
<br/>• Start one session.
<br/>• Read and write within that session.
<br/>• Catch transient transaction label.
<br/>• Retry the entire transaction from an idempotency-safe state.
<br/>• Do not retry external payment APIs inside a database transaction.
<br/>• Keep operations short and avoid user-facing waits.
<br/>• Use idempotency/outbox for external side effects.
<br/>• Do not use transactions as a distributed saga.`,
          text1: `<b>Real scenario</b>
          <br/>Reserve inventory and create a pending order. If inventory reserve succeeds but order create fails, withTransaction rolls the inventory update back. Publish order.pending in the outbox in the same transaction. Payment is outside the transaction.`,
          code1: `// --------------- Ex1 : retryable transaction ----------------
async function reserveAndCreate(command) {
  const session = await mongoose.startSession();

  try {
    let result;

    await session.withTransaction(
      async () => {
        await Inventory.updateOne(
          {
            tenantId: command.tenantId,
            sku: command.sku,
            available: { $gte: command.quantity }
          },
          { $inc: { available: -command.quantity, reserved: command.quantity } },
          { session }
        ).then((write) => {
          if (write.modifiedCount !== 1) {
            throw new AppError(409, "OUT_OF_STOCK",
              "Requested quantity is unavailable");
          }
        });

        const [order] = await Order.create([{
          tenantId: command.tenantId,
          userId: command.userId,
          sku: command.sku,
          quantity: command.quantity,
          status: "PENDING_PAYMENT"
        }], { session });

        await Outbox.create([{
          eventId: crypto.randomUUID(),
          eventType: "order.pending",
          aggregateId: String(order._id),
          payload: {
            tenantId: command.tenantId,
            orderId: String(order._id)
          }
        }], { session });

        result = { orderId: String(order._id) };
      },
      {
        readConcern: { level: "snapshot" },
        writeConcern: { w: "majority" },
        maxCommitTimeMS: 3000
      }
    );

    return result;
  } finally {
    await session.endSession();
  }
}`
        }
      ]
    },
    {
      id: 84,
      section: "",
      title: "7. How do you secure SSRF and unsafe URL fetches?",
      note: [
        {
          definition: `Server-Side Request Forgery occurs when a server fetches attacker-chosen URLs and reaches internal services, metadata endpoints, or private networks. It is not solved only by URL regex validation.`,
          interview: `Answer:
<br/>• Disallow arbitrary user input unless explicitly required.
<br/>• Parse URL and require HTTPS where appropriate.
<br/>• Resolve DNS server-side.
<br/>• Block loopback, link-local, private, multicast, reserved, and cloud metadata addresses.
<br/>• Recheck the IP after DNS to prevent DNS rebinding.
<br/>• Disable HTTP redirects or validate every redirect target.
<br/>• Use an egress allowlist and dedicated fetch proxy.
<br/>• Bound protocol, redirects, size, timeout, and content type.`,
          text1: `<b>Real scenario</b>
          <br/>A webhook import endpoint accepts <code>http://169.254.169.254/latest/meta-data/</code>. It would expose cloud credentials unless IP and protocol controls reject it. An SSRF-safe service sends outbound requests through a restricted proxy or allowlists approved hosts.`,
          code1: `// --------------- Ex1 : blocked address check ----------------
import net from "node:net";
import dns from "node:dns/promises";

function isBlockedAddress(address) {
  if (net.isIPv4(address)) {
    const [a, b] = address.split(".").map(Number);
    return (
      a === 10 ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 127) ||
      (a === 169 && b === 254) ||
      (a === 0)
    );
  }

  return address === "::1" ||
    address.startsWith("fc") ||
    address.startsWith("fd") ||
    address.startsWith("fe80:");
}

// --------------- Ex2 : validate host and resolved IP ----------------
async function safeFetch(userUrl, allowedHost) {
  const url = new URL(userUrl);
  if (url.protocol !== "https:") throw new Error("HTTPS required");
  if (url.username || url.password) throw new Error("Credentials forbidden");
  if (url.hostname !== allowedHost) throw new Error("Host not allowed");

  const addresses = await dns.lookup(url.hostname, { all: true });
  if (addresses.length === 0 ||
      addresses.every(({ address }) => isBlockedAddress(address))) {
    throw new Error("Unreachable target");
  }

  return fetch(url, {
    redirect: "manual",
    signal: AbortSignal.timeout(5000),
    headers: { Accept: "application/json" }
  });
}`
        }
      ]
    },
    {
      id: 85,
      section: "",
      title: "8. How do you design graceful shutdown and rolling deployments?",
      note: [
        {
          definition: `Graceful shutdown makes a process stop accepting traffic, remove readiness, drain existing work, close dependencies, flush telemetry, and exit. It prevents rolling deploys from dropping active requests or queue jobs.`,
          interview: `Answer:
<br/>• Kubernetes marks pod unready before SIGTERM.
<br/>• Express closes the listener.
<br/>• HTTP server waits for active requests.
<br/>• Queue workers stop pulling and finish or requeue jobs.
<br/>• MongoDB and Redis clients close.
<br/>• Logs/traces flush.
<br/>• A deadline forces exit.
<br/>• Readiness never just checks process liveness.
<br/>• Singleton jobs use leader election or an external scheduler.`,
          text1: `<b>Real scenario</b>
          <br/>During a rolling deploy, a pod receives SIGTERM while 200 active checkouts remain. The pod stops accepting new connections and lets active requests finish. Queue workers stop claiming jobs and release active work for replay. After 30 seconds it exits.`,
          code1: `let shuttingDown = false;

async function gracefulShutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  logger.info({ signal }, "Starting graceful shutdown");

  readinessReady = false;
  server.close(async () => {
    await Promise.race([
      drainHttpRequests(),
      sleep(20_000)
    ]);

    await queueWorker.close();
    await mongoose.disconnect();
    await redis.quit();
    await flushTelemetry();
    process.exit(0);
  });

  setTimeout(() => {
    logger.error("Forced shutdown timeout");
    process.exit(1);
  }, 30_000).unref();
}

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

let readinessReady = true;

app.get("/health/ready", async (req, res) => {
  if (!readinessReady) return res.status(503).json({ ready: false });

  const mongo = await mongoPingWithin(500);
  const redis = await redisPingWithin(500);
  res.status(mongo && redis ? 200 : 503).json({
    ready: mongo && redis,
    mongo,
    redis
  });
});`
        }
      ]
    },
    {
      id: 86,
      section: "",
      title: "9. How would you migrate MongoDB fields without downtime?",
      note: [
        {
          definition: `MongoDB migrations should be backward compatible across old and new application replicas. Use expand/contract, dual reads/writes, batched checkpointed updates, and strict validation only after rollback is no longer required.`,
          interview: `Answer:
<br/>1. Keep old field.
<br/>2. Add new field and schema version.
<br/>3. Deploy code that reads and writes both shapes.
<br/>4. Run a resumable batch migration.
<br/>5. Verify counts and read/ write consistency.
<br/>6. Switch read preference to new field.
<br/>7. Add strict validation and remove fallback later.
<br/><br/>Never loop over all documents in deployment startup or update 10 million documents in one operation.`,
          text1: `<b>Real scenario</b>
          <br/>Rename <code>customerAddress</code> to <code>shippingAddress</code>. Every replica for 30 minutes can be old or new. Dual-read avoids null data. The migration resumes from a checkpoint. Strict validation is enabled after both deployments are stable.`,
          code1: `// --------------- Ex1 : dual-read customer address ----------------
function getShippingAddress(customer) {
  if (customer.shippingAddress) return customer.shippingAddress;

  return {
    line1: customer.customerAddress?.line1 || "",
    city: customer.customerAddress?.city || "",
    postalCode: customer.customerAddress?.postalCode || ""
  };
}

// --------------- Ex2 : checkpointed migration ----------------
async function migrateCustomerAddressBatch() {
  const checkpoint = await MigrationCheckpoint.findOne({
    name: "customer-address-v2"
  }).lean();

  const filter = {
    schemaVersion: { $lt: 2 },
    shippingAddress: { $exists: false },
    ...(checkpoint ? { _id: { $gt: checkpoint.lastId } } : {})
  };

  const customers = await Customer.find(filter)
    .sort({ _id: 1 })
    .limit(500)
    .lean();

  if (!customers.length) return { complete: true };

  const operations = customers.map((customer) => ({
    updateOne: {
      filter: { _id: customer._id, schemaVersion: { $lt: 2 } },
      update: {
        $set: {
          shippingAddress: getShippingAddress(customer),
          schemaVersion: 2
        }
      }
    }
  }));

  await Customer.bulkWrite(operations, { ordered: false });
  await MigrationCheckpoint.updateOne(
    { name: "customer-address-v2" },
    { $set: { lastId: customers.at(-1)._id } },
    { upsert: true }
  );

  return { complete: false, migrated: operations.length };
}`
        }
      ]
    },
    {
      id: 87,
      section: "",
      title: "10. How do you design an order notification system?",
      note: [
        {
          definition: `The system must deliver order events reliably to email, push, SMS, WebSocket, and analytics without making checkout dependent on external providers.`,
          interview: `Answer:
<br/>• Checkout transaction creates order and outbox event.
<br/>• Publisher reads outbox with monotonic checkpoint.
<br/>• Broker assigns tenant/order partition key.
<br/>• Workers use idempotency event IDs.
<br/>• Retry transient failures with backoff and jitter.
<br/>• Dead-letter permanent failures.
<br/>• Alert on queue lag and oldest job age.
<br/>• WebSocket status also reconciles over REST.
<br/>• Consumers store inbox records to deduplicate replay.`,
          text1: `<b>Real scenario</b>
          <br/>A paid order creates <code>order.paid</code>. Email, invoice, SMS, analytics, and WebSocket use separate consumers. Payment state is the source of truth. Email delivery is not required to confirm payment.`,
          code1: `// --------------- Ex1 : outbox publisher ----------------
async function publishOrderEvents() {
  const events = await Outbox.find({
    publishedAt: null,
    attempts: { $lt: 10 }
  }).sort({ createdAt: 1 }).limit(100);

  for (const event of events) {
    await broker.publish(event.eventType, event.payload, {
      key: \`tenant:\${event.payload.tenantId}:order:\${event.aggregateId}\`,
      messageId: event.eventId
    });

    await Outbox.updateOne(
      { _id: event._id, publishedAt: null },
      { $set: { publishedAt: new Date() } }
    );
  }
}

// --------------- Ex2 : idempotent email consumer ----------------
async function consumeOrderPaid(job) {
  const inbox = await Inbox.findOneAndUpdate(
    { eventId: job.eventId },
    { $setOnInsert: { state: "PROCESSING" } },
    { upsert: true, new: true, includeResult: "after" }
  );

  if (!inbox.lastErrorObject?.upserted) {
    return { duplicate: true };
  }

  await emailProvider.send({
    to: job.payload.customerEmail,
    template: "order-paid",
    templateData: job.payload
  });

  await Inbox.updateOne(
    { eventId: job.eventId },
    { $set: { state: "DONE" } }
  );
}`
        }
      ]
    },



















































    {
      id: 1,
      section: `This notes by claude`,
      title: "what is Node.js and how does it work (V8, libuv, single thread)",
      note: [
        {
          interview: `<b>Node.js</b> is a <b>JavaScript runtime</b> built on Chrome's <b>V8 engine</b> that runs JS outside the browser. It uses an <b>event-driven, non-blocking I/O model</b> powered by <b>libuv</b>. JavaScript runs on a <b>single main thread</b>, while I/O (files, network, DNS) is handed to the OS or to libuv's <b>thread pool</b>, so one process can handle <b>thousands of concurrent connections</b>. It is excellent for <b>I/O-heavy</b> apps (APIs, chat, streaming) and a poor fit for <b>CPU-heavy</b> work on the main thread.`,
          definition: `<b>V8</b> compiles JavaScript to machine code (JIT). <b>libuv</b> is the C library that provides the <b>event loop, thread pool (default 4 threads), and async I/O</b>. <b>Node bindings</b> connect JS to C++ and OS features. Node is <b>not a language or a framework</b>, it is a runtime.`,
          text1: `<b>1) Architecture</b>
Your JS code
        ↓
<b>Node.js APIs</b> (fs, http, crypto, streams)
        ↓
<b>V8</b> (runs JS) + <b>libuv</b> (event loop, thread pool, async I/O)
        ↓
Operating system (sockets, files, timers)

<b>2) Why single thread can still be fast</b>
The main thread never <b>waits</b> for I/O. It registers a callback and moves on. When the OS finishes the work, the <b>event loop</b> runs the callback. Waiting is free, computing is not.

<b>3) What uses the libuv thread pool</b>
<b>fs</b> (most file operations), <b>dns.lookup</b>, <b>crypto</b> (pbkdf2, scrypt, randomBytes), <b>zlib</b>. Network sockets use the OS async mechanism (epoll, kqueue, IOCP), <b>not</b> the thread pool. Size is set with <b>UV_THREADPOOL_SIZE</b> (max 1024).

<b>4) Node vs Java/Spring (senior comparison)</b>
<b>Node</b> : 1 thread + event loop, great for many idle connections, low memory per connection, CPU work blocks everything.
<b>Spring MVC</b> : thread per request (or virtual threads), good for CPU plus blocking code, more memory per connection.
Scale Node with <b>cluster / multiple processes / containers</b>, and offload CPU work to <b>worker threads or queues</b>.

<b>5) When to use and when not to</b>
<b>Use</b> : REST/GraphQL APIs, real-time (WebSocket), BFF/API gateway, streaming, serverless, tooling.
<b>Avoid on main thread</b> : image/video processing, big JSON parsing, heavy loops, ML. Use worker threads, a queue with workers, or another service.

<b>6) Versions and basics</b>
Use an <b>LTS</b> version (even numbered). Check with <b>node -v</b>. Node 18+ has built-in <b>fetch</b>, <b>node:test</b>, and Node 20+ has <b>--watch</b> and <b>--env-file</b>. Prefix core modules with <b>node:</b> (node:fs) to make intent clear.

<b>7) Global objects</b>
<b>process</b> (env, argv, exit, memoryUsage, nextTick), <b>Buffer</b>, <b>setTimeout/setImmediate</b>, <b>console</b>, <b>__dirname</b> and <b>__filename</b> (CommonJS only; in ESM use import.meta.url). There is no <b>window</b> or <b>document</b>.`,
          code1: `// --------------- Ex1 : Minimal HTTP server (no framework) ---------------
const http = require('node:http');

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'UP' }));
  }
  res.writeHead(404);
  res.end('Not found');
});

server.listen(3000, () => console.log('Listening on 3000'));

// --------------- Ex2 : Blocking vs non-blocking ---------------
const fs = require('node:fs');

// BLOCKING : the whole process waits, no other request can run
const dataSync = fs.readFileSync('./big.txt', 'utf8');

// NON-BLOCKING : callback runs later, main thread stays free
fs.readFile('./big.txt', 'utf8', (err, data) => {
  if (err) return console.error(err);
  console.log('file read done');
});
console.log('this prints BEFORE file read done');

// --------------- Ex3 : CPU work blocks everyone (BAD) ---------------
// while this loop runs, /health on the same process cannot respond
function fib(n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); }
// app.get('/fib', (req, res) => res.json({ v: fib(42) }));   // freezes the server

// --------------- Ex4 : Thread pool size (set BEFORE the app starts) ---------------
// UV_THREADPOOL_SIZE=8 node server.js

// --------------- Ex5 : Useful process info ---------------
console.log(process.version, process.platform, process.pid);
console.log(process.memoryUsage());          // rss, heapTotal, heapUsed, external
console.log(process.env.NODE_ENV || 'development');`
        }
      ]
    },
    {
      id: 2,
      title: "event loop phases, microtasks, process.nextTick and setImmediate",
      note: [
        {
          interview: `The <b>event loop</b> repeatedly runs callbacks in <b>phases</b>: <b>timers -> pending callbacks -> idle/prepare -> poll -> check -> close callbacks</b>. Between every callback, Node drains the <b>process.nextTick queue first</b>, then the <b>promise microtask queue</b>. So the order is: <b>synchronous code, nextTick, promise .then/await, then timers/I/O/setImmediate</b>. Blocking the loop with heavy sync code delays <b>everything</b>.`,
          definition: `<b>Macrotasks</b> : timers, I/O callbacks, setImmediate. <b>Microtasks</b> : promise callbacks and queueMicrotask. <b>process.nextTick</b> is a special queue that runs <b>before</b> promise microtasks. Overusing nextTick or endless microtasks can <b>starve</b> the event loop.`,
          text1: `<b>1) The phases</b>
<b>timers</b> : runs setTimeout and setInterval callbacks whose time has expired.
<b>pending callbacks</b> : some system level callbacks (e.g., TCP errors).
<b>poll</b> : retrieves new I/O events and runs their callbacks. If nothing is scheduled, it can wait here.
<b>check</b> : runs <b>setImmediate</b> callbacks.
<b>close callbacks</b> : socket.on('close') and similar.

<b>2) Order of execution (memorize)</b>
1. All <b>synchronous</b> code.
2. <b>process.nextTick</b> queue.
3. <b>Promise microtasks</b> (then, catch, finally, code after await).
4. Then the loop moves to the next phase (timers, poll, check).
After <b>every</b> macrotask callback, steps 2 and 3 run again.

<b>3) setTimeout(0) vs setImmediate</b>
From the <b>main module</b> the order is <b>not guaranteed</b> (depends on process performance). Inside an <b>I/O callback</b>, <b>setImmediate always runs first</b> because the check phase comes right after poll.

<b>4) async/await and the loop</b>
<b>await</b> pauses the function and schedules the rest as a <b>microtask</b>. It does <b>not</b> block the thread. Code after the first await runs after the current synchronous code finishes.

<b>5) Blocking the loop (common production bugs)</b>
<b>JSON.parse/stringify of huge payloads</b>, <b>sync fs or crypto methods</b>, <b>catastrophic regex</b> (ReDoS), large loops, big array sorts, bcrypt with sync API. Symptoms : high latency for <b>all</b> requests, health checks failing.
Detect with <b>perf_hooks.monitorEventLoopDelay</b> or clinic.js. Fix by <b>chunking work with setImmediate</b>, using <b>worker threads</b>, or <b>streaming</b>.

<b>6) Timers are not exact</b>
setTimeout(fn, 100) means <b>at least</b> 100 ms. If the loop is busy, it runs later.

<b>7) Unhandled promise rejections</b>
Since Node 15 an unhandled rejection <b>crashes the process</b> by default. Always <b>catch</b> or use a central error handler.`,
          code1: `// --------------- Ex1 : Execution order puzzle (very common interview question) ---------------
console.log('1 sync start');

setTimeout(() => console.log('6 setTimeout'), 0);
setImmediate(() => console.log('7 setImmediate'));

Promise.resolve().then(() => console.log('4 promise microtask'));
process.nextTick(() => console.log('3 nextTick'));

(async () => {
  console.log('2 inside async (sync part)');
  await null;
  console.log('5 after await (microtask)');
})();

console.log('2b sync end');
// Output : 1, 2, 2b, 3 (nextTick), 4 (promise), 5 (await), 6/7 (timer and immediate order may vary)

// --------------- Ex2 : Inside an I/O callback setImmediate is always first ---------------
const fs = require('node:fs');
fs.readFile(__filename, () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));   // always prints first here
});

// --------------- Ex3 : Starving the loop with nextTick (BAD) ---------------
function loopForever() { process.nextTick(loopForever); }   // timers and I/O never run
// loopForever();

// --------------- Ex4 : Break a heavy loop into chunks so the loop can breathe ---------------
function processLargeArray(items, handler, chunkSize = 1000) {
  return new Promise((resolve) => {
    let index = 0;
    function next() {
      const end = Math.min(index + chunkSize, items.length);
      for (; index < end; index++) handler(items[index]);
      if (index < items.length) setImmediate(next);   // let I/O run between chunks
      else resolve();
    }
    next();
  });
}

// --------------- Ex5 : Measure event loop delay (detect blocking) ---------------
const { monitorEventLoopDelay } = require('node:perf_hooks');
const h = monitorEventLoopDelay({ resolution: 20 });
h.enable();
setInterval(() => {
  console.log('p99 loop delay ms:', (h.percentile(99) / 1e6).toFixed(1));
  h.reset();
}, 5000);

// --------------- Ex6 : Unhandled rejection safety net ---------------
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled rejection:', reason);
  // log, then exit and let the process manager restart (state may be corrupt)
  process.exit(1);
});`
        }
      ]
    },
    {
      id: 3,
      title: "modules: CommonJS vs ES Modules, npm, package.json and project setup",
      note: [
        {
          interview: `Node supports two module systems: <b>CommonJS (require / module.exports)</b>, loaded <b>synchronously</b> and cached, and <b>ES Modules (import / export)</b>, which are <b>static, asynchronous, and support top-level await</b>. ESM is enabled by <b>"type": "module"</b> in package.json or the <b>.mjs</b> extension. Modules are <b>cached after first load</b> (singleton behaviour), and <b>circular dependencies</b> return partially filled exports. Know <b>dependencies vs devDependencies</b>, <b>semver (^, ~)</b>, and <b>package-lock.json</b>.`,
          definition: `A <b>module</b> is a file with its own scope. <b>require()</b> wraps the file in a function, runs it once, and caches <b>module.exports</b> in <b>require.cache</b>. <b>npm</b> is the package manager, <b>package.json</b> describes the project, and <b>package-lock.json</b> pins exact versions for <b>reproducible installs</b>.`,
          text1: `<b>1) CommonJS vs ESM</b>
<b>Loading</b> : CJS is sync and dynamic (require can be anywhere). ESM is static (imports are analyzed first), enabling <b>tree shaking</b>.
<b>Values</b> : CJS exports a <b>copy</b> of the value. ESM exports <b>live bindings</b>.
<b>this at top level</b> : CJS = module.exports. ESM = undefined.
<b>__dirname</b> : only in CJS. In ESM use <b>import.meta.dirname</b> (Node 20.11+) or fileURLToPath(import.meta.url).
<b>Top-level await</b> : only ESM.
<b>JSON</b> : require('./a.json') works in CJS. In ESM use import with attributes or fs.readFile.
<b>Interop</b> : ESM can import CJS. CJS cannot require ESM (use dynamic import()), though newer Node versions are relaxing this.

<b>2) Module caching</b>
The same file required twice returns the <b>same object</b>. This is why a module can act as a <b>singleton</b> (for example a DB connection or config object).

<b>3) package.json fields to know</b>
<b>name, version, main, type, exports, scripts, engines, dependencies, devDependencies</b>.
<b>scripts</b> : start, dev, test, build, lint.
<b>engines</b> : declare required Node version.
<b>exports</b> : controls what consumers can import (public API).

<b>4) Semantic versioning</b>
<b>MAJOR.MINOR.PATCH</b>. <b>^1.4.2</b> allows 1.x.x (minor and patch updates). <b>~1.4.2</b> allows 1.4.x (patch only). Exact version has no prefix.
<b>npm ci</b> installs exactly from the lock file (use in CI and Docker). <b>npm install</b> may update the lock file.

<b>5) Dependency hygiene (senior)</b>
Commit <b>package-lock.json</b>. Run <b>npm audit</b>. Keep dependencies <b>few and maintained</b>. Use <b>npm ci --omit=dev</b> in production images. Check <b>license</b> and maintenance status. Beware of <b>supply chain attacks</b> (typosquatting, malicious postinstall scripts, use --ignore-scripts when possible).

<b>6) Environment configuration</b>
Follow the <b>12-factor</b> rule: config comes from <b>environment variables</b>. Use <b>.env</b> only locally (node --env-file=.env or dotenv). Never commit secrets. <b>Validate env at startup</b> and fail fast.

<b>7) Recommended folder structure</b>
src/ (config, routes, controllers, services, repositories or models, middlewares, utils, validators), tests/, package.json, .env.example, Dockerfile.

<b>8) Tooling</b>
<b>nodemon or node --watch</b> (dev reload), <b>ESLint + Prettier</b>, <b>Husky</b> (git hooks), <b>TypeScript</b> (tsx, ts-node, tsc) for large codebases, <b>pnpm/yarn</b> as alternatives to npm.`,
          code1: `// --------------- Ex1 : CommonJS ---------------
// math.js
function add(a, b) { return a + b; }
module.exports = { add };

// app.js
const { add } = require('./math');
console.log(add(2, 3));

// --------------- Ex2 : ES Modules (package.json has "type": "module") ---------------
// math.mjs or math.js
export function add(a, b) { return a + b; }
export default function multiply(a, b) { return a * b; }

// app.js
import multiply, { add } from './math.js';   // extension is REQUIRED in ESM
import fs from 'node:fs/promises';

const text = await fs.readFile('./notes.txt', 'utf8');   // top-level await

// __dirname replacement in ESM
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --------------- Ex3 : Module cache gives a singleton ---------------
// counter.js
let count = 0;
module.exports = { inc: () => ++count };

// a.js and b.js both do require('./counter') and share the SAME count

// --------------- Ex4 : Dynamic import from CommonJS ---------------
async function loadEsm() {
  const { default: chalk } = await import('chalk');
  console.log(chalk.green('works'));
}

// --------------- Ex5 : package.json (typical API project) ---------------
// {
//   "name": "order-api",
//   "version": "1.0.0",
//   "type": "module",
//   "main": "src/server.js",
//   "engines": { "node": ">=20" },
//   "scripts": {
//     "start": "node src/server.js",
//     "dev": "node --watch --env-file=.env src/server.js",
//     "test": "node --test",
//     "lint": "eslint ."
//   },
//   "dependencies": { "express": "^4.19.2", "mongoose": "^8.4.0", "zod": "^3.23.8" },
//   "devDependencies": { "eslint": "^9.0.0", "supertest": "^7.0.0" }
// }

// --------------- Ex6 : Validate environment variables at startup (fail fast) ---------------
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(3000),
  MONGO_URI: z.string().min(1),
  JWT_SECRET: z.string().min(32),
});

export const env = envSchema.parse(process.env);   // throws with a clear message if invalid

// --------------- Ex7 : Handy npm commands ---------------
// npm ci                       exact install from lock file (CI, Docker)
// npm ci --omit=dev            production install
// npm outdated                 see old packages
// npm audit fix                fix known vulnerabilities
// npx depcheck                 find unused dependencies`
        }
      ]
    },
    {
      id: 4,
      title: "asynchronous programming: callbacks, promises, async/await and error handling",
      note: [
        {
          interview: `Node async code evolved from <b>callbacks</b> (error-first, leads to <b>callback hell</b>), to <b>Promises</b> (chainable, with then/catch/finally), to <b>async/await</b> (promise-based, reads like sync code). Use <b>Promise.all</b> to run independent tasks <b>in parallel</b>, <b>Promise.allSettled</b> when failures are acceptable, <b>Promise.race/any</b> for timeouts and fallbacks. <b>await inside a for loop runs sequentially</b>, which is a classic performance bug. Always handle rejections and propagate errors to a <b>central handler</b>.`,
          definition: `A <b>Promise</b> is an object representing a future value with states <b>pending, fulfilled, rejected</b>. <b>async</b> functions always return a Promise. <b>await</b> unwraps a Promise, and a rejected Promise becomes a <b>thrown exception</b> that try/catch can handle.`,
          text1: `<b>1) Error-first callbacks</b>
Signature : <b>(err, result) => {}</b>. First argument is the error. Always check it first. Problem : nesting, repeated error handling, inversion of control.
<b>util.promisify</b> converts callback APIs to promises. Modern core modules also have <b>promise versions</b> (node:fs/promises, node:timers/promises).

<b>2) Promise combinators</b>
<b>Promise.all</b> : all succeed, or <b>fails fast</b> on the first rejection.
<b>Promise.allSettled</b> : waits for all, gives status of each.
<b>Promise.race</b> : first to settle (success or failure). Good for <b>timeouts</b>.
<b>Promise.any</b> : first to <b>succeed</b>. Fails only if all fail (AggregateError).

<b>3) Sequential vs parallel</b>
<b>await in a for...of</b> : sequential (use when order or rate limit matters).
<b>Promise.all(items.map(...))</b> : parallel (use when tasks are independent).
Unlimited parallelism on 10,000 items can <b>exhaust DB connections or memory</b>. Use a <b>concurrency limit</b> (p-limit, p-map, or chunking).
<b>Never use forEach with async callbacks</b>. forEach does not wait, so errors are lost and the code continues early.

<b>4) Error handling rules</b>
Wrap awaits in <b>try/catch</b> only where you can <b>handle or add context</b>. Otherwise let it bubble up.
Create <b>custom error classes</b> (AppError with statusCode and isOperational).
<b>Operational errors</b> (bad input, DB down, timeout) : handle and respond. <b>Programmer errors</b> (undefined access, bug) : log and restart.
In Express 4, async route errors are <b>not caught automatically</b>, wrap handlers or use a helper. Express 5 handles rejected promises automatically.

<b>5) Timeouts and cancellation</b>
Use <b>AbortController</b> and <b>AbortSignal.timeout(ms)</b> to cancel fetch, fs, timers and your own work. Always put <b>timeouts on outbound calls</b>.

<b>6) Retry with backoff</b>
For transient failures (network, 503) retry with <b>exponential backoff + jitter</b>, and only if the operation is <b>idempotent</b>.

<b>7) EventEmitter and promises</b>
<b>events.once(emitter, 'event')</b> returns a promise. <b>for await (const x of stream)</b> consumes streams with async iteration.

<b>8) Common mistakes</b>
Forgetting <b>await</b> (you get a Promise, not the value). Mixing callbacks and promises. <b>return await</b> vs <b>return</b> inside try/catch (you need return await to catch errors from that promise). Creating promises inside loops without limiting concurrency. Swallowing errors with empty catch.`,
          code1: `// --------------- Ex1 : Callback hell vs async/await ---------------
// callback style
fs.readFile('a.txt', 'utf8', (e1, a) => {
  if (e1) return cb(e1);
  fs.readFile('b.txt', 'utf8', (e2, b) => {
    if (e2) return cb(e2);
    cb(null, a + b);
  });
});

// async/await style
const fsp = require('node:fs/promises');
async function readBoth() {
  const a = await fsp.readFile('a.txt', 'utf8');
  const b = await fsp.readFile('b.txt', 'utf8');
  return a + b;
}

// --------------- Ex2 : promisify a callback API ---------------
const { promisify } = require('node:util');
const crypto = require('node:crypto');
const pbkdf2 = promisify(crypto.pbkdf2);
const key = await pbkdf2('password', 'salt', 100000, 64, 'sha512');

// --------------- Ex3 : parallel vs sequential ---------------
// slow : 3 calls one after another
const user = await getUser(id);
const orders = await getOrders(id);
const cart = await getCart(id);

// fast : independent calls at the same time
const [user2, orders2, cart2] = await Promise.all([getUser(id), getOrders(id), getCart(id)]);

// partial failure allowed
const results = await Promise.allSettled([getUser(id), getRecommendations(id)]);
const recs = results[1].status === 'fulfilled' ? results[1].value : [];

// --------------- Ex4 : forEach with async is a BUG ---------------
items.forEach(async (item) => { await save(item); });   // does NOT wait, errors are lost
// correct
for (const item of items) { await save(item); }          // sequential
await Promise.all(items.map((item) => save(item)));      // parallel (limit it for big lists)

// --------------- Ex5 : concurrency limit without a library ---------------
async function mapWithLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      results[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}
// await mapWithLimit(userIds, 5, sendEmail);

// --------------- Ex6 : timeout with AbortSignal ---------------
async function fetchWithTimeout(url, ms = 3000) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(ms) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } catch (err) {
    if (err.name === 'TimeoutError') throw new AppError('Upstream timeout', 504);
    throw err;
  }
}

// --------------- Ex7 : retry with exponential backoff and jitter ---------------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function retry(fn, { retries = 3, baseDelay = 200 } = {}) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt >= retries) throw err;
      const delay = baseDelay * 2 ** attempt + Math.random() * 100;
      await sleep(delay);
    }
  }
}

// --------------- Ex8 : custom error class ---------------
class AppError extends Error {
  constructor(message, statusCode = 500, code = 'INTERNAL_ERROR') {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

// --------------- Ex9 : return await matters inside try/catch ---------------
async function a() { try { return riskyAsync(); } catch (e) { /* NOT reached on rejection */ } }
async function b() { try { return await riskyAsync(); } catch (e) { /* reached */ } }`
        }
      ]
    },
    {
      id: 5,
      title: "core modules: fs, path, os, events (EventEmitter), url and crypto",
      note: [
        {
          interview: `The most used core modules: <b>fs</b> (files, prefer <b>fs/promises</b>), <b>path</b> (cross-platform paths), <b>os</b> (system info), <b>events</b> (<b>EventEmitter</b>, the base of streams and http), <b>crypto</b> (hashing, HMAC, random, encryption), <b>url</b>, <b>util</b>, <b>http/https</b>, <b>child_process</b>, <b>worker_threads</b>. Always use <b>async APIs in servers</b>, build paths with <b>path.join/resolve</b>, and never trust user input in file paths (<b>path traversal</b>).`,
          definition: `<b>EventEmitter</b> implements the <b>observer pattern</b>: objects <b>emit</b> named events and listeners registered with <b>on/once</b> are called <b>synchronously in registration order</b>. Many Node classes extend it (Server, Stream, Process).`,
          text1: `<b>1) fs</b>
<b>fs.promises</b> (or node:fs/promises) : readFile, writeFile, appendFile, mkdir, readdir, stat, rm, rename.
<b>Sync methods</b> (readFileSync) are fine at <b>startup</b> (loading config), not inside request handlers.
For <b>large files use streams</b>, not readFile (which loads the whole file into memory).
Check existence with <b>try/catch around access</b> or stat. Avoid the check-then-use race (<b>TOCTOU</b>).

<b>2) path</b>
<b>path.join</b> (joins segments), <b>path.resolve</b> (absolute path), <b>basename, extname, dirname, parse</b>. Never build paths with string concatenation (Windows vs Linux separators).
<b>Path traversal</b> : if a user sends ../../etc/passwd, resolve the path and check it <b>starts with the allowed base directory</b>.

<b>3) os</b>
<b>os.cpus().length</b> (for cluster size), <b>os.totalmem/freemem</b>, <b>os.hostname</b>, <b>os.tmpdir()</b>. In containers, CPU and memory limits (cgroups) may differ from what os reports, use <b>os.availableParallelism()</b>.

<b>4) EventEmitter details</b>
<b>on / addListener</b> : add. <b>once</b> : run one time. <b>off / removeListener</b> : remove. <b>emit</b> : trigger.
The special <b>'error'</b> event : if emitted with <b>no listener</b>, Node <b>throws and may crash</b> the process.
Default max listeners is <b>10</b>, a warning means a possible <b>memory leak</b> (listeners added repeatedly and never removed).
Listeners run <b>synchronously</b>. Use setImmediate or queues inside if you need async behaviour.

<b>5) crypto essentials</b>
<b>Hashing files or data</b> : createHash('sha256').
<b>HMAC</b> (signature with secret) : createHmac, used for webhooks. Compare signatures with <b>timingSafeEqual</b>.
<b>Random values</b> : crypto.randomBytes, randomUUID. Never Math.random for tokens.
<b>Passwords</b> : use <b>bcrypt or argon2</b> (or scrypt), never plain SHA256.
<b>Encryption</b> : AES-256-GCM with a unique IV per message.

<b>6) util</b>
<b>promisify, inspect, format, types, TextEncoder/TextDecoder, parseArgs</b>.

<b>7) URL and querystring</b>
Use the <b>WHATWG URL</b> and <b>URLSearchParams</b>, not the legacy url.parse.

<b>8) Timers module</b>
<b>node:timers/promises</b> gives awaitable setTimeout and setImmediate.`,
          code1: `// --------------- Ex1 : fs/promises basics ---------------
const fs = require('node:fs/promises');
const path = require('node:path');

async function demo() {
  const dir = path.join(__dirname, 'data');
  await fs.mkdir(dir, { recursive: true });

  const file = path.join(dir, 'orders.json');
  await fs.writeFile(file, JSON.stringify([{ id: 1 }], null, 2));
  const orders = JSON.parse(await fs.readFile(file, 'utf8'));
  await fs.appendFile(path.join(dir, 'log.txt'), 'saved ' + orders.length + '\\n');

  const files = await fs.readdir(dir, { withFileTypes: true });
  for (const f of files) console.log(f.name, f.isDirectory() ? 'dir' : 'file');

  await fs.rm(path.join(dir, 'log.txt'), { force: true });
}

// --------------- Ex2 : prevent path traversal ---------------
function safeResolve(baseDir, userPath) {
  const base = path.resolve(baseDir);
  const full = path.resolve(base, userPath);
  if (!full.startsWith(base + path.sep)) {
    throw new AppError('Invalid path', 400);
  }
  return full;
}
// safeResolve('/app/uploads', '../../etc/passwd')  -> throws

// --------------- Ex3 : EventEmitter (order domain events) ---------------
const EventEmitter = require('node:events');

class OrderEvents extends EventEmitter {}
const orderEvents = new OrderEvents();

orderEvents.on('order.created', (order) => console.log('send email for', order.id));
orderEvents.on('order.created', (order) => console.log('update stats for', order.id));
orderEvents.once('order.first', () => console.log('only once'));
orderEvents.on('error', (err) => console.error('event error:', err.message));   // always add this

orderEvents.emit('order.created', { id: 101 });
orderEvents.emit('order.first');
orderEvents.emit('order.first');   // ignored

// await a single event
const { once } = require('node:events');
// const [data] = await once(orderEvents, 'order.created');

// --------------- Ex4 : crypto (hash, HMAC, random, timing safe compare) ---------------
const crypto = require('node:crypto');

const sha = crypto.createHash('sha256').update('hello').digest('hex');
const token = crypto.randomBytes(32).toString('hex');
const id = crypto.randomUUID();

function verifyWebhook(rawBody, signatureHex, secret) {
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest();
  const received = Buffer.from(signatureHex, 'hex');
  return received.length === expected.length && crypto.timingSafeEqual(received, expected);
}

// --------------- Ex5 : AES-256-GCM encrypt and decrypt ---------------
function encrypt(plainText, key32Bytes) {
  const iv = crypto.randomBytes(12);                          // unique per message
  const cipher = crypto.createCipheriv('aes-256-gcm', key32Bytes, iv);
  const enc = Buffer.concat([cipher.update(plainText, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, enc]).toString('base64');
}

function decrypt(payloadB64, key32Bytes) {
  const buf = Buffer.from(payloadB64, 'base64');
  const iv = buf.subarray(0, 12);
  const tag = buf.subarray(12, 28);
  const data = buf.subarray(28);
  const decipher = crypto.createDecipheriv('aes-256-gcm', key32Bytes, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
}

// --------------- Ex6 : URL and query params ---------------
const url = new URL('https://shop.com/api/orders?status=PAID&page=2');
console.log(url.pathname, url.searchParams.get('status'), Number(url.searchParams.get('page')));

// --------------- Ex7 : os info for sizing workers ---------------
const os = require('node:os');
console.log(os.availableParallelism(), os.totalmem() / 1024 / 1024, 'MB');`
        }
      ]
    },
    {
      id: 6,
      title: "buffers and streams (backpressure, pipeline, large file handling)",
      note: [
        {
          interview: `A <b>Buffer</b> is a fixed-size chunk of <b>raw binary memory</b> outside the V8 heap. A <b>Stream</b> processes data <b>piece by piece</b> instead of loading everything into memory, so you can handle a <b>10 GB file with a few MB of RAM</b>. Four types: <b>Readable, Writable, Duplex, Transform</b>. Always use <b>stream.pipeline</b> (handles errors and cleanup) instead of manual pipe, and respect <b>backpressure</b> so a fast producer does not overwhelm a slow consumer.`,
          definition: `<b>Backpressure</b> is the mechanism where a writable stream signals (<b>write() returns false</b>, then emits <b>'drain'</b>) that its internal buffer is full, and the readable must <b>pause</b>. <b>pipe/pipeline</b> manage this automatically. <b>highWaterMark</b> is the buffer size threshold (default 16 KB, 16 objects in object mode).`,
          text1: `<b>1) Why streams</b>
<b>fs.readFile</b> on a 2 GB file loads 2 GB into memory (and may crash). A stream reads <b>64 KB chunks</b>, so memory stays flat. Streams also give <b>lower latency</b> (start sending before the full file is read).

<b>2) Stream types</b>
<b>Readable</b> : source (fs.createReadStream, http request on server, process.stdin).
<b>Writable</b> : destination (fs.createWriteStream, http response, process.stdout).
<b>Duplex</b> : both (TCP socket).
<b>Transform</b> : Duplex that modifies data (zlib gzip, crypto cipher, CSV parser).

<b>3) Modes</b>
<b>Flowing</b> (data events or pipe) and <b>paused</b>. Use <b>async iteration</b> (for await...of) for the simplest consumption.
<b>Object mode</b> : chunks are JS objects (rows) instead of buffers.

<b>4) pipe vs pipeline</b>
<b>pipe</b> does not destroy other streams on error, which causes <b>leaks of file descriptors</b>. <b>stream.pipeline</b> (and the promise version in node:stream/promises) propagates errors and cleans up everything. Always use pipeline.

<b>5) Real time uses</b>
<b>File download API</b> : stream from disk or S3 to the response. <b>CSV import</b> : parse row by row and insert in batches. <b>Compression</b> : gzip on the fly. <b>Proxying</b> : pipe request to another service. <b>Log processing</b>.

<b>6) Buffer facts</b>
<b>Buffer.from(string, encoding)</b>, <b>buf.toString('utf8' | 'hex' | 'base64')</b>, <b>Buffer.alloc(n)</b> (zero-filled, safe) vs <b>allocUnsafe</b> (fast but may contain old data). <b>Buffer.concat</b>, <b>subarray</b> (shares memory). Buffers are <b>Uint8Array</b> subclasses.
A multi-byte UTF-8 character can be split across chunks, so use <b>setEncoding('utf8')</b> or a StringDecoder when converting chunks to text.

<b>7) Web Streams</b>
Node also supports the WHATWG <b>ReadableStream</b> (used by fetch). Convert with Readable.fromWeb and Readable.toWeb when mixing.

<b>8) Common mistakes</b>
Reading whole uploads into memory. Ignoring the 'error' event. Not handling client disconnects (use pipeline so streams are destroyed). Building huge strings by concatenation in a loop. Forgetting to set <b>Content-Type</b> and <b>Content-Length / Content-Disposition</b> for downloads.`,
          code1: `// --------------- Ex1 : BAD (loads whole file) vs GOOD (stream) in an HTTP download ---------------
// BAD
// app.get('/report', async (req, res) => res.send(await fs.promises.readFile('big.csv')));

// GOOD
const fs = require('node:fs');
const { pipeline } = require('node:stream/promises');

app.get('/report', async (req, res, next) => {
  try {
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="report.csv"');
    await pipeline(fs.createReadStream('big.csv'), res);   // handles errors and client disconnect
  } catch (err) {
    next(err);
  }
});

// --------------- Ex2 : gzip a file with pipeline ---------------
const zlib = require('node:zlib');
await pipeline(
  fs.createReadStream('app.log'),
  zlib.createGzip(),
  fs.createWriteStream('app.log.gz')
);

// --------------- Ex3 : custom Transform stream (uppercase) ---------------
const { Transform } = require('node:stream');

const upper = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  },
});
// process.stdin.pipe(upper).pipe(process.stdout);

// --------------- Ex4 : CSV import in batches (object mode, constant memory) ---------------
const readline = require('node:readline');

async function importCsv(filePath, saveBatch, batchSize = 1000) {
  const rl = readline.createInterface({
    input: fs.createReadStream(filePath),
    crlfDelay: Infinity,
  });

  let batch = [];
  let isHeader = true;
  for await (const line of rl) {
    if (isHeader) { isHeader = false; continue; }
    const [sku, name, price] = line.split(',');
    batch.push({ sku, name, price: Number(price) });
    if (batch.length >= batchSize) {
      await saveBatch(batch);          // awaiting here applies natural backpressure
      batch = [];
    }
  }
  if (batch.length) await saveBatch(batch);
}

// --------------- Ex5 : manual backpressure handling ---------------
function writeMany(writable, items) {
  let i = 0;
  function write() {
    let ok = true;
    while (i < items.length && ok) {
      ok = writable.write(items[i++] + '\\n');
    }
    if (i < items.length) writable.once('drain', write);   // wait until buffer is empty
    else writable.end();
  }
  write();
}

// --------------- Ex6 : async iteration over a readable ---------------
async function countBytes(path) {
  let total = 0;
  for await (const chunk of fs.createReadStream(path)) total += chunk.length;
  return total;
}

// --------------- Ex7 : Buffer basics ---------------
const buf = Buffer.from('Hello', 'utf8');
console.log(buf, buf.toString('hex'), buf.toString('base64'));
const joined = Buffer.concat([Buffer.from('A'), Buffer.from('B')]);
const safe = Buffer.alloc(16);        // zero filled

// --------------- Ex8 : proxy upload straight to another service without buffering ---------------
// req (Readable) -> upstream request (Writable)
const http = require('node:http');
app.post('/proxy-upload', (req, res, next) => {
  const upstream = http.request('http://storage:9000/upload', { method: 'POST', headers: req.headers });
  pipeline(req, upstream).catch(next);
  upstream.on('response', (r) => r.pipe(res));
});`
        }
      ]
    },
    {
      id: 7,
      title: "scaling Node.js: cluster, worker threads, child processes and PM2",
      note: [
        {
          interview: `One Node process uses <b>one CPU core</b> for JavaScript. To use all cores: <b>cluster</b> (multiple processes sharing one port), <b>PM2</b> (process manager with cluster mode), or simply run <b>many containers</b> behind a load balancer (preferred in Kubernetes). For CPU-heavy tasks inside one app use <b>worker threads</b> (shared memory possible, same process). Use <b>child_process</b> to run other programs or scripts. Keep services <b>stateless</b> so any instance can serve any request.`,
          definition: `<b>Cluster</b> forks <b>worker processes</b> (each with its own V8 and event loop) that share the server port, the primary distributes connections (round-robin on Linux). <b>Worker threads</b> run JS in <b>separate threads</b> within one process, communicating by <b>message passing</b> or <b>SharedArrayBuffer</b>.`,
          text1: `<b>1) Choosing the right tool</b>
<b>Many requests, I/O bound</b> : run <b>multiple Node processes</b> (cluster, PM2, or containers).
<b>CPU bound job inside a request</b> : <b>worker threads</b> (with a <b>thread pool</b> like piscina) or push the job to a <b>queue (BullMQ)</b> processed by separate worker services.
<b>Run external tools (ffmpeg, git, python)</b> : <b>child_process</b> (spawn for streams, execFile for small outputs, avoid exec with user input).

<b>2) Cluster details</b>
Primary process forks <b>os.availableParallelism()</b> workers. If a worker dies, the primary can <b>fork a new one</b>. In-memory state (sessions, caches, counters) is <b>not shared</b>, so use <b>Redis</b> or a database.
In Kubernetes prefer <b>1 process per container</b> and scale replicas with <b>HPA</b>. Cluster inside a container is only useful if you give it several CPUs.

<b>3) PM2 (VM based deployments)</b>
<b>pm2 start app.js -i max</b> (cluster mode), auto restart on crash, <b>pm2 reload</b> (zero downtime), logs, memory limit restart (<b>max_memory_restart</b>), ecosystem file. On containers use the <b>pm2-runtime</b> or skip PM2 entirely.

<b>4) Worker threads</b>
Good for hashing, image resize, parsing big files, encryption, math. Data between threads is <b>copied</b> (structured clone) unless you transfer <b>ArrayBuffers</b> or share <b>SharedArrayBuffer</b>. Creating a thread per request is expensive, so use a <b>pool</b>.

<b>5) Child processes</b>
<b>spawn</b> : streams output, best for long running or big output. <b>exec</b> : runs in a shell and buffers output (<b>shell injection risk</b> with user input). <b>execFile</b> : no shell, safer. <b>fork</b> : spawn a Node script with an IPC channel.

<b>6) Statelessness checklist</b>
No in-memory sessions (use JWT or Redis). No local file storage for uploads (use S3/object storage). No in-memory rate limit counters (use Redis). Scheduled jobs must run <b>once</b> across instances (use a lock or a queue).

<b>7) Graceful shutdown</b>
On <b>SIGTERM</b> stop accepting new connections, finish in-flight requests, close DB and queues, then exit. Kubernetes sends SIGTERM before killing the pod.

<b>8) Load balancing</b>
Nginx, cloud load balancers or Kubernetes services in front. Enable <b>keep-alive</b>, health checks, and sticky sessions only if truly needed (WebSockets with Socket.IO long polling).`,
          code1: `// --------------- Ex1 : Cluster ---------------
const cluster = require('node:cluster');
const os = require('node:os');

if (cluster.isPrimary) {
  const workers = os.availableParallelism();
  console.log('Primary', process.pid, 'starting', workers, 'workers');
  for (let i = 0; i < workers; i++) cluster.fork();

  cluster.on('exit', (worker, code, signal) => {
    console.error('Worker', worker.process.pid, 'died. Restarting...');
    cluster.fork();                                   // self healing
  });
} else {
  require('./server');                                // each worker starts the HTTP server on the same port
}

// --------------- Ex2 : Worker thread for CPU work (single file) ---------------
const { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');

if (isMainThread) {
  function runInWorker(n) {
    return new Promise((resolve, reject) => {
      const worker = new Worker(__filename, { workerData: n });
      worker.once('message', resolve);
      worker.once('error', reject);
      worker.once('exit', (code) => { if (code !== 0) reject(new Error('Worker exit ' + code)); });
    });
  }

  app.get('/fib/:n', async (req, res, next) => {
    try { res.json({ result: await runInWorker(Number(req.params.n)) }); }
    catch (e) { next(e); }                            // event loop stays free while worker computes
  });
} else {
  function fib(n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); }
  parentPort.postMessage(fib(workerData));
}

// --------------- Ex3 : Worker pool with piscina (recommended in real projects) ---------------
// npm i piscina
const Piscina = require('piscina');
const pool = new Piscina({ filename: require.resolve('./resize-worker.js'), maxThreads: 4 });
// const result = await pool.run({ path: 'photo.jpg', width: 300 });

// resize-worker.js
// module.exports = async ({ path, width }) => { /* CPU heavy work */ return 'done'; };

// --------------- Ex4 : child_process (safe usage) ---------------
const { execFile, spawn } = require('node:child_process');
const { promisify } = require('node:util');
const execFileP = promisify(execFile);

const { stdout } = await execFileP('git', ['rev-parse', 'HEAD']);   // no shell, args as array
console.log(stdout.trim());

// BAD : shell injection if fileName comes from a user
// exec('convert ' + fileName + ' out.png');

// stream a long running process
const ff = spawn('ffmpeg', ['-i', 'in.mp4', '-vn', 'out.mp3']);
ff.stderr.on('data', (d) => process.stderr.write(d));
ff.on('close', (code) => console.log('ffmpeg exited with', code));

// --------------- Ex5 : PM2 ecosystem.config.js ---------------
// module.exports = {
//   apps: [{
//     name: 'order-api',
//     script: 'src/server.js',
//     instances: 'max',
//     exec_mode: 'cluster',
//     max_memory_restart: '500M',
//     env: { NODE_ENV: 'production', PORT: 3000 }
//   }]
// };
// pm2 start ecosystem.config.js
// pm2 reload order-api        (zero downtime restart)

// --------------- Ex6 : Graceful shutdown ---------------
const server = app.listen(process.env.PORT || 3000);

async function shutdown(signal) {
  console.log(signal, 'received, shutting down gracefully');
  server.close(async () => {                          // stop new connections, wait for in-flight
    try {
      await mongoose.connection.close();
      await redis.quit();
      process.exit(0);
    } catch (e) {
      process.exit(1);
    }
  });
  setTimeout(() => process.exit(1), 10000).unref();   // force exit if stuck
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));`
        }
      ]
    },
    {
      id: 8,
      title: "Node.js performance, memory leaks, debugging, logging and production best practices",
      note: [
        {
          interview: `Production Node.js needs: <b>never block the event loop</b>, <b>caching</b> (Redis), <b>connection pooling</b>, <b>compression</b>, <b>keep-alive</b>, <b>structured logging (pino)</b>, <b>metrics (Prometheus/prom-client)</b>, <b>health checks</b>, <b>graceful shutdown</b>, <b>heap/CPU profiling</b>, and <b>fail-fast configuration</b>. For memory leaks: take <b>heap snapshots</b>, compare them, and look for growing arrays/maps, unremoved listeners, global caches, and closures holding big objects.`,
          definition: `A <b>memory leak</b> is memory that is <b>still referenced but no longer needed</b>, so the garbage collector cannot free it. V8 heap is limited (default roughly 2 to 4 GB depending on version/system), configurable with <b>--max-old-space-size</b>. <b>Process managers must restart</b> a crashed process because Node state after an uncaught exception is unreliable.`,
          text1: `<b>1) Performance checklist</b>
<b>Avoid sync APIs</b> in request paths. <b>Paginate</b> all lists. <b>Use indexes</b> in the database. <b>Cache</b> hot data (Redis, in-memory LRU with TTL).
<b>Reuse connections</b> : one Mongo client per process, <b>http keep-alive agents</b>.
<b>Compress</b> responses (gzip/brotli) at the proxy or with middleware.
<b>Select only needed fields</b> from the database (projection, lean).
<b>Parallelize</b> independent calls with Promise.all (with limits).
<b>Offload</b> heavy work to queues (BullMQ + Redis) and workers.
<b>Use a CDN</b> for static files, do not serve big static assets from Node.

<b>2) Common memory leak sources</b>
<b>Global arrays/objects/Maps</b> that only grow (caches without limit or TTL).
<b>Event listeners</b> added per request and never removed.
<b>Timers</b> (setInterval) never cleared.
<b>Closures</b> capturing large objects.
<b>Unclosed resources</b> : streams, DB cursors, sockets.
<b>Request-scoped data stored in module-level variables.</b>

<b>3) Finding leaks and slowness</b>
<b>process.memoryUsage()</b> (watch heapUsed trend). <b>node --inspect</b> + Chrome DevTools : heap snapshot, allocation timeline, CPU profile. <b>clinic.js</b> (doctor, flame, bubbleprof). <b>0x</b> flamegraphs. <b>--heap-prof</b>. Compare 2 snapshots and look at objects that grow.
Monitor <b>event loop lag, heap used, GC pause, active handles, p95/p99 latency, error rate</b>.

<b>4) Logging</b>
Use <b>pino</b> (fast, JSON) or winston. Log <b>structured JSON</b> with <b>requestId/correlationId, userId, route, latency, status</b>. Levels : error, warn, info, debug. <b>Never log passwords, tokens, card data</b> (use redaction). Log to <b>stdout</b>, let the platform ship it (ELK, Loki, CloudWatch). Do not use console.log in production code paths.

<b>5) Health checks</b>
<b>/health/live</b> (process is up) and <b>/health/ready</b> (DB and dependencies reachable) for Kubernetes probes.

<b>6) Error and crash policy</b>
Handle <b>unhandledRejection</b> and <b>uncaughtException</b> by logging and <b>exiting</b> so the orchestrator restarts a clean process. Do not try to continue running.

<b>7) Production configuration</b>
<b>NODE_ENV=production</b> (Express optimizations, less verbose errors). Run as <b>non-root</b>. Use <b>npm ci --omit=dev</b>. Pin the Node version (LTS). Use a <b>multi-stage Docker build</b> and a small base image (alpine or slim, check native module compatibility). Set <b>--max-old-space-size</b> below the container memory limit.

<b>8) Observability stack</b>
Logs (pino + ELK/Loki), metrics (<b>prom-client</b> + Prometheus + Grafana), traces (<b>OpenTelemetry</b> to Jaeger/Tempo), errors (Sentry), uptime checks.

<b>9) Security basics at runtime</b>
Keep dependencies patched. Do not run with root. Limit body size. Use <b>helmet, rate limiting, input validation</b> (covered in Express notes). Disable <b>x-powered-by</b>.`,
          code1: `// --------------- Ex1 : Memory leak (BAD) ---------------
const cache = {};                                  // grows forever
app.get('/user/:id', async (req, res) => {
  if (!cache[req.params.id]) cache[req.params.id] = await loadUser(req.params.id);
  res.json(cache[req.params.id]);
});

// --------------- Ex2 : Bounded cache with TTL (GOOD) ---------------
// npm i lru-cache
const { LRUCache } = require('lru-cache');
const userCache = new LRUCache({ max: 1000, ttl: 60 * 1000 });

app.get('/user/:id', async (req, res) => {
  let user = userCache.get(req.params.id);
  if (!user) {
    user = await loadUser(req.params.id);
    userCache.set(req.params.id, user);
  }
  res.json(user);
});

// --------------- Ex3 : Listener leak (BAD) and fix ---------------
app.get('/stream', (req, res) => {
  const handler = (msg) => res.write('data: ' + msg + '\\n\\n');
  bus.on('message', handler);
  req.on('close', () => bus.off('message', handler));   // REMOVE it, otherwise leak grows per request
});

// --------------- Ex4 : pino logger with redaction and request id ---------------
// npm i pino pino-http
const pino = require('pino');
const pinoHttp = require('pino-http');
const crypto = require('node:crypto');

const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  redact: ['req.headers.authorization', 'req.headers.cookie', 'password', '*.token'],
});

app.use(pinoHttp({
  logger,
  genReqId: (req) => req.headers['x-request-id'] || crypto.randomUUID(),
}));

app.get('/orders', (req, res) => {
  req.log.info({ userId: req.user?.id }, 'listing orders');   // includes reqId automatically
  res.json([]);
});

// --------------- Ex5 : Health endpoints ---------------
app.get('/health/live', (req, res) => res.json({ status: 'UP' }));

app.get('/health/ready', async (req, res) => {
  const mongoOk = mongoose.connection.readyState === 1;
  let redisOk = true;
  try { await redis.ping(); } catch { redisOk = false; }
  const ready = mongoOk && redisOk;
  res.status(ready ? 200 : 503).json({ status: ready ? 'UP' : 'DOWN', mongoOk, redisOk });
});

// --------------- Ex6 : Prometheus metrics ---------------
// npm i prom-client
const client = require('prom-client');
client.collectDefaultMetrics();                      // heap, event loop lag, GC, CPU

const httpDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Request duration',
  labelNames: ['method', 'route', 'status'],
  buckets: [0.05, 0.1, 0.3, 0.5, 1, 2, 5],
});

app.use((req, res, next) => {
  const end = httpDuration.startTimer();
  res.on('finish', () => end({ method: req.method, route: req.route?.path || req.path, status: res.statusCode }));
  next();
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

// --------------- Ex7 : Crash policy ---------------
process.on('uncaughtException', (err) => {
  logger.fatal(err, 'uncaught exception');
  process.exit(1);                                   // let Docker/Kubernetes/PM2 restart
});

// --------------- Ex8 : Debug and profile commands ---------------
// node --inspect src/server.js                       then open chrome://inspect
// node --heap-prof src/server.js                     writes a .heapprofile
// node --max-old-space-size=768 src/server.js        keep below container memory limit
// npx clinic doctor -- node src/server.js

// --------------- Ex9 : Dockerfile (multi-stage, non-root) ---------------
// FROM node:20-alpine AS deps
// WORKDIR /app
// COPY package*.json ./
// RUN npm ci --omit=dev
//
// FROM node:20-alpine
// WORKDIR /app
// ENV NODE_ENV=production
// COPY --from=deps /app/node_modules ./node_modules
// COPY src ./src
// COPY package.json ./
// USER node
// EXPOSE 3000
// CMD ["node", "src/server.js"]`
        }
      ]
    },
    {
      id: 9,
      title: "Express.js basics: app, routing, request/response and middleware",
      note: [
        {
          interview: `<b>Express</b> is a minimal, unopinionated web framework on top of Node's http module. Its core idea is the <b>middleware pipeline</b>: every request flows through functions <b>(req, res, next)</b> in the order they are registered. A middleware either <b>ends the response</b> or calls <b>next()</b>. <b>Error-handling middleware</b> has <b>4 arguments (err, req, res, next)</b> and is registered <b>last</b>. <b>Order matters</b> for everything (body parser before routes, error handler at the end).`,
          definition: `<b>Middleware</b> is a function with access to <b>req, res and next</b>. Types: <b>application-level</b> (app.use), <b>router-level</b> (router.use), <b>error-handling</b>, <b>built-in</b> (express.json, express.static), and <b>third-party</b> (helmet, cors, morgan). A <b>Router</b> is a mini app used to modularize routes.`,
          text1: `<b>1) Request flow</b>
Request -> <b>logging</b> -> <b>security headers (helmet)</b> -> <b>CORS</b> -> <b>body parser</b> -> <b>auth</b> -> <b>validation</b> -> <b>route handler (controller)</b> -> response
If anything throws or calls <b>next(err)</b>, Express skips to the <b>error-handling middleware</b>.

<b>2) Routing</b>
<b>app.get/post/put/patch/delete(path, ...handlers)</b>. Route params <b>/users/:id</b> (req.params), query string <b>?page=2</b> (req.query), body (req.body), headers (req.headers), cookies (req.cookies with cookie-parser).
<b>express.Router()</b> groups routes by feature and is mounted with <b>app.use('/api/orders', orderRouter)</b>.
<b>Route order</b> : first match wins, so put specific routes before generic ones (/users/me before /users/:id).

<b>3) Request and response essentials</b>
<b>res.status(201).json(obj)</b>, <b>res.send</b>, <b>res.redirect</b>, <b>res.sendFile</b>, <b>res.download</b>, <b>res.cookie</b>, <b>res.set</b>.
<b>You can send only one response</b>. Calling res.json after the response is sent gives "Cannot set headers after they are sent". Always <b>return</b> after sending in early exits.

<b>4) Built-in middleware</b>
<b>express.json({ limit: '1mb' })</b> : parse JSON (always set a limit). <b>express.urlencoded</b> : forms. <b>express.static</b> : serve files (better served by Nginx/CDN in production).

<b>5) Writing middleware</b>
Authentication, request id, timing, validation, authorization (role check), rate limiting. Factory pattern lets you pass options: <b>requireRole('ADMIN')</b> returns the middleware.

<b>6) Async handlers</b>
In <b>Express 4</b> a rejected promise in an async handler is <b>not</b> passed to the error handler (the request hangs). Wrap handlers with an <b>asyncHandler</b> helper or use the <b>express-async-errors</b> package. <b>Express 5</b> forwards rejected promises automatically.

<b>7) Status codes (REST)</b>
200 OK, <b>201 Created</b>, <b>204 No Content</b>, 400 Bad Request, 401 Unauthorized (not logged in), 403 Forbidden (no permission), 404, 409 Conflict, 422 Validation, 429 Too Many Requests, 500, 503.

<b>8) app settings</b>
<b>app.set('trust proxy', 1)</b> when behind Nginx or a load balancer (needed for correct req.ip, secure cookies and rate limiting). <b>app.disable('x-powered-by')</b>.

<b>9) Express vs alternatives</b>
<b>Fastify</b> (faster, schema based), <b>NestJS</b> (Angular-like structure on Express/Fastify, popular for large teams), <b>Koa</b>, <b>Hono</b>.`,
          code1: `// --------------- Ex1 : Minimal app (server.js and app.js separated for testing) ---------------
// app.js
const express = require('express');
const app = express();

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => res.json({ status: 'UP' }));

module.exports = app;

// server.js
const app = require('./app');
app.listen(process.env.PORT || 3000, () => console.log('API started'));

// --------------- Ex2 : Router per feature ---------------
// routes/order.routes.js
const router = require('express').Router();

router.get('/', orderController.list);                 // GET /api/orders?page=1
router.get('/:id', orderController.getById);           // GET /api/orders/10
router.post('/', orderController.create);              // POST /api/orders
router.patch('/:id/cancel', orderController.cancel);   // PATCH /api/orders/10/cancel
module.exports = router;

// app.js
app.use('/api/orders', require('./routes/order.routes'));

// --------------- Ex3 : Custom middlewares ---------------
// request id and timing
app.use((req, res, next) => {
  req.id = req.headers['x-request-id'] || crypto.randomUUID();
  res.setHeader('X-Request-Id', req.id);
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    console.log(req.id, req.method, req.originalUrl, res.statusCode, ms.toFixed(1) + 'ms');
  });
  next();
});

// middleware factory (role check)
const requireRole = (...roles) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: 'Unauthenticated' });
  if (!roles.includes(req.user.role)) return res.status(403).json({ message: 'Forbidden' });
  next();
};
router.delete('/:id', requireRole('ADMIN'), orderController.remove);

// --------------- Ex4 : asyncHandler for Express 4 ---------------
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.get('/:id', asyncHandler(async (req, res) => {
  const order = await orderService.getById(req.params.id, req.user.id);
  res.json(order);
}));

// --------------- Ex5 : 404 and centralized error handler (must be LAST) ---------------
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found: ' + req.method + ' ' + req.originalUrl });
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.statusCode || 500;
  if (status >= 500) console.error(req.id, err);          // log full details server side
  res.status(status).json({
    code: err.code || 'INTERNAL_ERROR',
    message: status >= 500 ? 'Something went wrong' : err.message,   // never leak internals
    requestId: req.id,
  });
});

// --------------- Ex6 : params, query, body, headers ---------------
router.get('/search', (req, res) => {
  const page = Number(req.query.page) || 1;
  const size = Math.min(Number(req.query.size) || 10, 50);
  res.json({ page, size, q: req.query.q });
});

router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { name, price } = req.body;
  const auth = req.get('Authorization');
  res.status(200).json({ id, name, price, hasAuth: Boolean(auth) });
});

// --------------- Ex7 : Cookies ---------------
// npm i cookie-parser
const cookieParser = require('cookie-parser');
app.use(cookieParser());
res.cookie('refreshToken', token, { httpOnly: true, secure: true, sameSite: 'strict', maxAge: 7 * 24 * 3600 * 1000 });`
        }
      ]
    },
    {
      id: 10,
      title: "Express project architecture: layers, validation, error handling and API design",
      note: [
        {
          interview: `A clean Express API uses <b>layers</b>: <b>routes</b> (URL mapping) -> <b>controllers</b> (HTTP in/out only) -> <b>services</b> (business logic) -> <b>repositories/models</b> (database). Validate input with <b>Zod/Joi</b> in a middleware, throw <b>custom AppErrors</b>, and handle everything in <b>one central error middleware</b> that returns a consistent error format. Return <b>DTO-like shaped responses</b> (never raw DB documents with internal fields), version the API (<b>/api/v1</b>), and document it with <b>OpenAPI/Swagger</b>.`,
          definition: `<b>Separation of concerns</b> : controllers know about <b>req/res</b>, services know about <b>business rules</b> and not about Express, repositories know about <b>the database</b>. This makes the business logic <b>unit testable without HTTP</b> and lets you change the database or framework with less impact.`,
          text1: `<b>1) Folder structure (feature based for bigger apps)</b>
src/
  config/ (env, db, redis)
  modules/
    order/ (order.routes.js, order.controller.js, order.service.js, order.repository.js, order.model.js, order.validation.js)
    user/
    product/
  middlewares/ (auth, validate, errorHandler, rateLimit, requestId)
  utils/ (AppError, asyncHandler, logger)
  app.js, server.js
Feature folders keep related code together and scale better than one big controllers folder.

<b>2) Responsibilities</b>
<b>Route</b> : path, middleware chain (auth, validate), controller method.
<b>Controller</b> : read input, call service, choose status code, return JSON. No business logic.
<b>Service</b> : rules, transactions, calling other services, throwing AppError.
<b>Repository</b> : queries only. Optional but useful for testing and swapping databases.

<b>3) Validation</b>
Validate <b>body, params and query</b> before the controller. <b>Zod</b> (TypeScript friendly), <b>Joi</b>, or <b>express-validator</b>. <b>Whitelist fields</b> (strip unknown keys) to prevent <b>mass assignment</b> (user sending role: ADMIN). Return <b>400/422</b> with a list of field errors.
Never trust the client for <b>userId, price, role</b>. Take userId from the token and prices from the database.

<b>4) Error handling design</b>
<b>AppError(message, statusCode, code)</b> for expected errors. Translate known library errors (Mongoose ValidationError, CastError, duplicate key 11000, JWT errors) into proper HTTP errors in <b>one place</b>. Unknown errors become <b>500 with a generic message</b> and are logged with the request id.

<b>5) Consistent response shape</b>
Success : <b>{ data, meta }</b> (meta for pagination). Error : <b>{ code, message, details, requestId }</b>. Consistency helps frontend and API clients (React) a lot.

<b>6) REST design rules</b>
Nouns not verbs (/orders, not /getOrders). Plural collections. Correct verbs and status codes. <b>Idempotent</b> PUT/DELETE. <b>PATCH</b> for partial updates. <b>Pagination</b> (page/size or cursor), <b>filtering and sorting</b> with whitelisted fields. <b>Idempotency-Key</b> for payments or order creation. <b>ETag/Cache-Control</b> where useful. Version in the URL or header.

<b>7) Dependency injection in Node</b>
No container needed. Pass dependencies through <b>constructor/factory functions</b> (createOrderService({ orderRepo, productClient })). It makes testing with fakes simple. NestJS provides a full DI container if you want Spring-like structure.

<b>8) Config and secrets</b>
Central <b>config module</b> validated at startup. No process.env scattered in the code.

<b>9) API documentation</b>
<b>swagger-jsdoc + swagger-ui-express</b> or generate OpenAPI from Zod schemas. Keep it in sync, it is the contract for the React team.`,
          code1: `// --------------- Ex1 : AppError and error mapping ---------------
// utils/AppError.js
class AppError extends Error {
  constructor(message, statusCode = 500, code = 'INTERNAL_ERROR', details) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.isOperational = true;
  }
}
module.exports = AppError;

// middlewares/errorHandler.js
const mongoose = require('mongoose');
const AppError = require('../utils/AppError');

function normalizeError(err) {
  if (err instanceof AppError) return err;
  if (err instanceof mongoose.Error.ValidationError) {
    const details = Object.values(err.errors).map((e) => ({ field: e.path, message: e.message }));
    return new AppError('Validation failed', 422, 'VALIDATION_ERROR', details);
  }
  if (err instanceof mongoose.Error.CastError) {
    return new AppError('Invalid ' + err.path, 400, 'INVALID_ID');
  }
  if (err.code === 11000) {                                   // duplicate key
    const field = Object.keys(err.keyPattern || {})[0];
    return new AppError(field + ' already exists', 409, 'DUPLICATE_KEY');
  }
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return new AppError('Invalid or expired token', 401, 'INVALID_TOKEN');
  }
  if (err.type === 'entity.too.large') return new AppError('Payload too large', 413, 'PAYLOAD_TOO_LARGE');
  return err;
}

module.exports = (err, req, res, next) => {
  if (res.headersSent) return next(err);
  const e = normalizeError(err);
  const status = e.statusCode || 500;
  if (status >= 500) req.log?.error({ err }, 'unhandled error');
  res.status(status).json({
    code: e.code || 'INTERNAL_ERROR',
    message: status >= 500 ? 'Something went wrong' : e.message,
    details: e.details,
    requestId: req.id,
  });
};

// --------------- Ex2 : Zod validation middleware (body, params, query) ---------------
// npm i zod
const { z } = require('zod');

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse({ body: req.body, params: req.params, query: req.query });
  if (!result.success) {
    const details = result.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message }));
    return next(new AppError('Validation failed', 422, 'VALIDATION_ERROR', details));
  }
  req.body = result.data.body;          // sanitized data, unknown keys removed (use .strict() to reject)
  req.query = result.data.query;
  next();
};

// modules/order/order.validation.js
const createOrderSchema = z.object({
  body: z.object({
    items: z.array(z.object({
      productId: z.string().length(24),
      quantity: z.number().int().min(1).max(10),
    })).min(1),
    address: z.object({ street: z.string().min(3), city: z.string().min(2), pincode: z.string().length(6) }),
  }).strict(),
  params: z.object({}),
  query: z.object({}),
});

// --------------- Ex3 : Layers (route -> controller -> service -> repository) ---------------
// order.routes.js
router.post('/', authenticate, validate(createOrderSchema), orderController.create);

// order.controller.js
exports.create = asyncHandler(async (req, res) => {
  const order = await orderService.createOrder(req.user.id, req.body, req.get('Idempotency-Key'));
  res.status(201).json({ data: order });
});

// order.service.js (no req/res here)
exports.createOrder = async (userId, input, idempotencyKey) => {
  const existing = await orderRepository.findByIdempotencyKey(userId, idempotencyKey);
  if (existing) return existing;                                   // duplicate click, same result

  const products = await productRepository.findByIds(input.items.map((i) => i.productId));
  if (products.length !== input.items.length) throw new AppError('Product not found', 404, 'PRODUCT_NOT_FOUND');

  const items = input.items.map((i) => {
    const p = products.find((x) => x.id === i.productId);
    if (p.stock < i.quantity) throw new AppError(p.name + ' is out of stock', 409, 'OUT_OF_STOCK');
    return { productId: p.id, name: p.name, price: p.price, quantity: i.quantity };   // price from DB, not client
  });
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return orderRepository.create({ userId, items, total, status: 'PENDING', idempotencyKey });
};

// --------------- Ex4 : Factory based dependency injection (easy to test) ---------------
function createOrderService({ orderRepository, productRepository, paymentClient }) {
  return {
    async createOrder(userId, input) { /* uses injected dependencies */ },
  };
}
// in tests : createOrderService({ orderRepository: fakeRepo, ... })

// --------------- Ex5 : Paginated and filtered list endpoint ---------------
exports.list = asyncHandler(async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const size = Math.min(Number(req.query.size) || 10, 50);
  const allowedSort = ['createdAt', 'total'];
  const sortField = allowedSort.includes(req.query.sort) ? req.query.sort : 'createdAt';

  const { items, total } = await orderService.list(req.user.id, { page, size, sortField, status: req.query.status });
  res.json({ data: items, meta: { page, size, total, totalPages: Math.ceil(total / size) } });
});

// --------------- Ex6 : Swagger UI ---------------
// npm i swagger-ui-express yamljs
// const swaggerUi = require('swagger-ui-express');
// app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openApiDocument));`
        }
      ]
    },
    {
      id: 11,
      title: "authentication and authorization in Express (JWT, bcrypt, refresh tokens, cookies, RBAC)",
      note: [
        {
          interview: `Hash passwords with <b>bcrypt (or argon2)</b>, issue a <b>short-lived JWT access token (15 min)</b> and a <b>long-lived refresh token (7 days, stored hashed in the DB, rotated on use)</b>. Send the refresh token in an <b>httpOnly, secure, sameSite cookie</b> and keep the access token <b>in memory</b> on the React side to reduce XSS risk. Authenticate with a <b>middleware that verifies the token</b>, authorize with <b>role/permission middleware</b>, and always take <b>userId from the token, never from the request body</b> (prevents IDOR).`,
          definition: `<b>Authentication</b> proves identity (login). <b>Authorization</b> decides access (roles, ownership). A <b>JWT</b> is <b>header.payload.signature</b>, stateless and verifiable without a DB call. It is <b>signed, not encrypted</b>, so never put secrets in the payload. <b>Refresh token rotation</b> issues a new refresh token on each refresh and invalidates the old one, detecting theft.`,
          text1: `<b>1) Login flow</b>
1. Client sends email and password to <b>POST /api/auth/login</b> (over HTTPS).
2. Server finds the user, compares with <b>bcrypt.compare</b>. Same error for wrong email or password (prevents <b>user enumeration</b>).
3. Server creates <b>access token</b> (15 min) and <b>refresh token</b> (random string, store its <b>hash</b> in DB with expiry and userId).
4. Refresh token goes in an <b>httpOnly cookie</b>, access token in the JSON response.
5. React sends <b>Authorization: Bearer accessToken</b>. On 401 it calls <b>POST /api/auth/refresh</b>, gets a new access token, retries.
6. Logout deletes the refresh token from the DB and clears the cookie.

<b>2) Where to store tokens in the browser</b>
<b>localStorage</b> : easy but readable by any XSS script. <b>httpOnly cookie</b> : not readable by JS, but needs <b>CSRF protection</b> (sameSite=strict/lax, CSRF token for cross-site setups). Common compromise : access token in memory, refresh token in httpOnly cookie.

<b>3) bcrypt rules</b>
Use cost factor <b>10 to 12</b>. bcrypt is <b>intentionally slow</b>, use the <b>async</b> API (it runs in the thread pool), never the sync one. Max input is 72 bytes. Argon2id is the modern recommendation.

<b>4) JWT best practices</b>
Strong secret (32+ random bytes) from env, or <b>RS256</b> key pair for multi-service setups. Set <b>expiresIn</b>, <b>issuer</b>, <b>audience</b>. Specify <b>algorithms: ['HS256']</b> when verifying (prevents algorithm confusion). Keep payload small: sub (userId), role. Revoke access tokens by <b>short expiry</b> (or a Redis blacklist for instant logout).

<b>5) Authorization patterns</b>
<b>RBAC</b> : roles (USER, ADMIN) via requireRole middleware. <b>Ownership checks</b> : order.userId must equal token userId (service layer). <b>Permissions/ABAC</b> for finer control (CASL library).
Return <b>404 instead of 403</b> for other users' resources if you want to hide existence.

<b>6) CSRF and CORS</b>
CSRF matters when cookies are used for auth. Use <b>sameSite</b> cookies, check <b>Origin</b>, or use a CSRF token. CORS must allow the React origin with <b>credentials: true</b> and an explicit origin (not *).

<b>7) Other security features</b>
<b>Rate limit login</b> and add <b>account lockout</b> or progressive delay. <b>Email verification</b> and <b>password reset</b> with one-time, expiring, hashed tokens. <b>2FA (TOTP)</b>. <b>OAuth2 / social login</b> with Passport.js or Auth0/Keycloak/Firebase/Clerk. Many teams use a managed identity provider instead of writing auth.

<b>8) Common mistakes</b>
Storing plain passwords, long-lived access tokens, secrets in code, trusting a role sent by the client, not verifying the algorithm, returning password hashes in responses (use <b>select: false</b> in the schema), comparing tokens without constant time, putting JWT in the URL.`,
          code1: `// --------------- Ex1 : Token helpers ---------------
// npm i jsonwebtoken bcrypt
const jwt = require('jsonwebtoken');
const crypto = require('node:crypto');

const signAccessToken = (user) =>
  jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: '15m',
    issuer: 'shop-api',
    audience: 'shop-web',
    algorithm: 'HS256',
  });

const newRefreshToken = () => crypto.randomBytes(48).toString('hex');
const hashToken = (t) => crypto.createHash('sha256').update(t).digest('hex');

// --------------- Ex2 : Auth service ---------------
const bcrypt = require('bcrypt');

exports.register = async ({ name, email, password }) => {
  if (await User.exists({ email })) throw new AppError('Email already registered', 409, 'EMAIL_EXISTS');
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, passwordHash });
  return { id: user.id, name: user.name, email: user.email };
};

exports.login = async ({ email, password }, meta) => {
  const user = await User.findOne({ email }).select('+passwordHash');   // hash is select:false in schema
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!ok) throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');   // same message always

  const accessToken = signAccessToken(user);
  const refreshToken = newRefreshToken();
  await RefreshToken.create({
    userId: user.id,
    tokenHash: hashToken(refreshToken),
    expiresAt: new Date(Date.now() + 7 * 24 * 3600 * 1000),
    userAgent: meta.userAgent,
  });
  return { accessToken, refreshToken, user: { id: user.id, name: user.name, role: user.role } };
};

exports.refresh = async (rawToken) => {
  const stored = await RefreshToken.findOne({ tokenHash: hashToken(rawToken) });
  if (!stored || stored.revoked || stored.expiresAt < new Date()) {
    // reuse of an old token may mean theft, revoke the whole family
    if (stored) await RefreshToken.updateMany({ userId: stored.userId }, { revoked: true });
    throw new AppError('Invalid refresh token', 401, 'INVALID_REFRESH');
  }
  stored.revoked = true;                                       // rotation : old token is single use
  await stored.save();

  const user = await User.findById(stored.userId);
  const newToken = newRefreshToken();
  await RefreshToken.create({ userId: user.id, tokenHash: hashToken(newToken),
                              expiresAt: new Date(Date.now() + 7 * 24 * 3600 * 1000) });
  return { accessToken: signAccessToken(user), refreshToken: newToken };
};

// --------------- Ex3 : Controller sets the cookie ---------------
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  path: '/api/auth',
  maxAge: 7 * 24 * 3600 * 1000,
};

exports.login = asyncHandler(async (req, res) => {
  const { accessToken, refreshToken, user } = await authService.login(req.body, { userAgent: req.get('user-agent') });
  res.cookie('refreshToken', refreshToken, cookieOptions);
  res.json({ accessToken, user });
});

exports.logout = asyncHandler(async (req, res) => {
  await authService.logout(req.cookies.refreshToken);
  res.clearCookie('refreshToken', { path: '/api/auth' });
  res.status(204).end();
});

// --------------- Ex4 : authenticate and authorize middleware ---------------
const authenticate = (req, res, next) => {
  const header = req.get('Authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return next(new AppError('Authentication required', 401, 'NO_TOKEN'));
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ['HS256'], issuer: 'shop-api', audience: 'shop-web',
    });
    req.user = { id: payload.sub, role: payload.role };
    next();
  } catch (e) {
    next(new AppError('Invalid or expired token', 401, 'INVALID_TOKEN'));
  }
};

const requireRole = (...roles) => (req, res, next) =>
  roles.includes(req.user?.role) ? next() : next(new AppError('Forbidden', 403, 'FORBIDDEN'));

// --------------- Ex5 : Ownership check (prevents IDOR) ---------------
exports.getOrder = async (orderId, user) => {
  const order = await Order.findById(orderId).lean();
  if (!order || (order.userId.toString() !== user.id && user.role !== 'ADMIN')) {
    throw new AppError('Order not found', 404, 'ORDER_NOT_FOUND');     // hide existence
  }
  return order;
};

// --------------- Ex6 : React side idea (axios interceptor refreshes on 401) ---------------
// api.interceptors.response.use(r => r, async (error) => {
//   if (error.response?.status === 401 && !error.config._retry) {
//     error.config._retry = true;
//     const { data } = await axios.post('/api/auth/refresh', {}, { withCredentials: true });
//     setAccessToken(data.accessToken);
//     error.config.headers.Authorization = 'Bearer ' + data.accessToken;
//     return api(error.config);
//   }
//   return Promise.reject(error);
// });`
        }
      ]
    },
    {
      id: 12,
      title: "Express security: helmet, CORS, rate limiting, injection protection and secure uploads",
      note: [
        {
          interview: `Secure an Express API with: <b>helmet</b> (security headers), <b>CORS with an allow-list</b>, <b>rate limiting</b> (Redis store for multiple instances), <b>body size limits</b>, <b>input validation</b>, <b>NoSQL injection protection</b> (reject operators like $gt in user input), <b>XSS output safety</b>, <b>HTTPS + secure cookies</b>, <b>dependency audits</b>, <b>secrets in env/secret manager</b>, and <b>safe file uploads</b> (type, size, random names, not served from the app folder). Follow the <b>OWASP Top 10</b>.`,
          definition: `<b>NoSQL injection</b> : an attacker sends JSON like <b>{ "email": { "$ne": null }, "password": { "$ne": null } }</b> and the query matches any user. <b>ReDoS</b> : a crafted string makes a regex take exponential time and blocks the event loop. <b>CORS</b> is a <b>browser</b> rule, it does not protect your API from curl or servers.`,
          text1: `<b>1) Helmet</b>
Sets headers such as <b>Content-Security-Policy, X-Content-Type-Options, Strict-Transport-Security, X-Frame-Options</b>, and removes X-Powered-By. One line, big win.

<b>2) CORS</b>
Allow only <b>known origins</b> (your React app). With cookies use <b>credentials: true</b> and a specific origin. Handle <b>preflight (OPTIONS)</b>. Do not use origin '*' together with credentials.

<b>3) Rate limiting and brute force</b>
<b>express-rate-limit</b> with a <b>Redis store</b> (rate-limit-redis) so limits work across instances. Stricter limits for <b>/login, /register, /forgot-password</b>. Also use slow-down, captcha for abuse, and WAF/CDN limits at the edge.

<b>4) Injection protection</b>
<b>NoSQL</b> : validate types with Zod (a string stays a string), use <b>express-mongo-sanitize</b> or Mongoose <b>sanitizeFilter</b>, never pass req.body directly into a query.
<b>Command injection</b> : never build shell commands from input (use execFile with an args array).
<b>Path traversal</b> : validate file paths.
<b>ReDoS</b> : avoid user-controlled regex, escape input with an escapeRegex helper, use safe regex.
<b>SSRF</b> : validate URLs before fetching them server side and block internal IPs.
<b>Prototype pollution</b> : be careful merging user objects (lodash merge, Object.assign with __proto__). Validation with strict schemas helps.

<b>5) XSS</b>
The API returns JSON, so React escapes output by default. Risk appears when you render HTML from user content (dangerouslySetInnerHTML). Sanitize with <b>DOMPurify</b> on the client or <b>sanitize-html</b> on the server for rich text. Set a strict <b>CSP</b>.

<b>6) CSRF</b>
Needed when auth uses cookies. Use <b>sameSite</b> and CSRF tokens or double submit cookie. Bearer tokens in the Authorization header are not sent automatically by browsers, so they are not vulnerable to classic CSRF.

<b>7) File upload security</b>
Use <b>multer</b> with <b>size limits</b>, <b>file count limits</b>, <b>allowed MIME types and magic number check</b> (file-type library, MIME header can be faked). Generate <b>random file names</b>, never trust the original name. Store in <b>S3/object storage</b>, not the app disk. Scan for malware if needed. Serve with correct headers and from a <b>separate domain/CDN</b>. Use <b>pre-signed URLs</b> to let the browser upload directly to S3, so big files never go through Node.

<b>8) Secrets and config</b>
No secrets in Git. Use <b>environment variables, Docker/K8s secrets, Vault, AWS Secrets Manager</b>. Rotate keys. Different secrets per environment.

<b>9) HTTP and transport</b>
Terminate <b>HTTPS</b> at the proxy, set <b>trust proxy</b>, use HSTS, secure cookies. Limit <b>request body size</b> (express.json limit), set <b>server timeouts</b> (headersTimeout, requestTimeout) against slowloris.

<b>10) Dependency and supply chain</b>
<b>npm audit</b>, Dependabot/Renovate, lock files, avoid abandoned packages, review postinstall scripts.

<b>11) Security logging</b>
Log auth failures, permission denials and rate limit hits, without logging secrets. Alert on spikes.

<b>12) Checklist before go-live</b>
HTTPS, helmet, CORS allow-list, rate limits, validation everywhere, hashed passwords, short JWT, no sensitive data in logs, audit passed, least privilege DB user, backups, error messages without stack traces, monitoring.`,
          code1: `// --------------- Ex1 : Security middleware stack (order matters) ---------------
// npm i helmet cors express-rate-limit rate-limit-redis express-mongo-sanitize hpp compression
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const hpp = require('hpp');
const mongoSanitize = require('express-mongo-sanitize');

app.set('trust proxy', 1);
app.use(helmet());

const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173').split(',');
app.use(cors({
  origin: (origin, cb) => (!origin || allowedOrigins.includes(origin) ? cb(null, true) : cb(new Error('CORS blocked'))),
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Idempotency-Key'],
  maxAge: 600,
}));

app.use(compression());
app.use(express.json({ limit: '100kb' }));
app.use(mongoSanitize());          // strips keys starting with $ or containing .
app.use(hpp());                    // prevents HTTP parameter pollution (?a=1&a=2)

// --------------- Ex2 : Rate limiting with Redis (works across many instances) ---------------
const { rateLimit } = require('express-rate-limit');
const { RedisStore } = require('rate-limit-redis');

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false,
  store: new RedisStore({ sendCommand: (...args) => redis.sendCommand(args) }),
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,                                   // 5 attempts per 15 minutes per IP
  skipSuccessfulRequests: true,
  message: { code: 'TOO_MANY_ATTEMPTS', message: 'Try again later' },
});

app.use('/api', apiLimiter);
app.use('/api/auth/login', loginLimiter);

// --------------- Ex3 : NoSQL injection example and fix ---------------
// attacker body : { "email": { "$ne": null }, "password": "x" }
// BAD
// const user = await User.findOne({ email: req.body.email });     // email is an object, query matches anyone

// GOOD : validate types
const loginSchema = z.object({ email: z.string().email(), password: z.string().min(8).max(72) }).strict();

// also Mongoose option
mongoose.set('sanitizeFilter', true);        // wraps $ operators from user input in $eq

// --------------- Ex4 : Escape user input before using it in a regex ---------------
const escapeRegex = (s) => s.replace(/[.*+?^$()|[\\]\\\\{}]/g, '\\\\$&');
const nameRegex = new RegExp(escapeRegex(req.query.q), 'i');
// better : use a text index or Atlas Search for searching

// --------------- Ex5 : Secure upload with multer (memory, then send to S3) ---------------
// npm i multer file-type
const multer = require('multer');
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },           // 2 MB
  fileFilter: (req, file, cb) => {
    const ok = ['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype);
    cb(ok ? null : new AppError('Only JPG, PNG or WEBP allowed', 415, 'UNSUPPORTED_MEDIA'), ok);
  },
});

router.post('/avatar', authenticate, upload.single('avatar'), asyncHandler(async (req, res) => {
  const { fileTypeFromBuffer } = await import('file-type');
  const real = await fileTypeFromBuffer(req.file.buffer);   // check real content, not just the header
  if (!real || !['image/jpeg', 'image/png', 'image/webp'].includes(real.mime)) {
    throw new AppError('Invalid image', 415, 'UNSUPPORTED_MEDIA');
  }
  const key = 'avatars/' + req.user.id + '/' + crypto.randomUUID() + '.' + real.ext;   // never use original name
  await s3.send(new PutObjectCommand({ Bucket: process.env.S3_BUCKET, Key: key, Body: req.file.buffer, ContentType: real.mime }));
  res.status(201).json({ key });
}));

// --------------- Ex6 : Pre-signed upload URL (browser uploads straight to S3) ---------------
// const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
// const url = await getSignedUrl(s3, new PutObjectCommand({ Bucket, Key, ContentType }), { expiresIn: 300 });
// res.json({ uploadUrl: url, key });

// --------------- Ex7 : Server timeouts against slow clients ---------------
const server = app.listen(3000);
server.headersTimeout = 20000;
server.requestTimeout = 30000;
server.keepAliveTimeout = 65000;     // greater than the load balancer idle timeout (often 60s)

// --------------- Ex8 : Webhook signature (raw body needed) ---------------
app.post('/api/payments/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const signature = req.get('X-Signature') || '';
  if (!verifyWebhook(req.body, signature, process.env.WEBHOOK_SECRET)) return res.sendStatus(401);
  const event = JSON.parse(req.body.toString('utf8'));
  // handle event idempotently
  res.sendStatus(200);
});`
        }
      ]
    },
    {
      id: 13,
      title: "Express with Redis: caching, sessions, queues (BullMQ), email and background jobs",
      note: [
        {
          interview: `Use <b>Redis</b> in a Node/Express system for <b>caching</b> (cache-aside with TTL), <b>rate limiting</b>, <b>session or token blacklist</b>, <b>distributed locks</b>, <b>pub/sub</b>, and as the broker for <b>BullMQ job queues</b>. Slow or unreliable work (emails, PDFs, image processing, third-party calls, report generation) must be done <b>in background workers</b>, not inside the request. Jobs need <b>retries, backoff, idempotency and a dead-letter strategy</b>.`,
          definition: `<b>Cache-aside</b> : read from cache, on a miss load from the DB, store in cache with a TTL. <b>Write path</b> : update the DB, then <b>invalidate</b> the cache key. A <b>queue</b> decouples the producer (API) from the consumer (worker), giving <b>resilience, smoothing of load spikes and retries</b>.`,
          text1: `<b>1) Cache-aside steps</b>
1. Build a <b>key</b> (product:123).
2. <b>GET</b> from Redis. If found, return it.
3. If missing, query MongoDB, <b>SET with EX (TTL)</b>, return it.
4. On update or delete, <b>DEL</b> the key (or publish an invalidation event).
Use <b>short TTLs</b> and <b>jitter</b> (random extra seconds) so many keys do not expire at once.

<b>2) Cache problems and answers</b>
<b>Cache stampede</b> (hot key expires, 1000 requests hit the DB) : use a <b>lock</b> or request coalescing, refresh ahead, jitter.
<b>Cache penetration</b> (requests for non-existing keys) : cache <b>null results</b> for a short time, or a bloom filter.
<b>Stale data</b> : acceptable for catalog data with short TTL, not for balances and stock.
<b>Memory</b> : set <b>maxmemory</b> and an eviction policy (allkeys-lru).

<b>3) What not to cache</b>
Highly personalized data, rapidly changing numbers needing accuracy, large objects that are cheap to compute.

<b>4) Redis data types</b>
<b>String</b> (cache, counters INCR), <b>Hash</b> (objects, cart), <b>List</b> (simple queues), <b>Set</b>, <b>Sorted Set</b> (leaderboards, delayed jobs, rate limiting windows), <b>Stream</b> (event log), <b>Pub/Sub</b>, <b>Geo</b>, <b>HyperLogLog</b>.

<b>5) Background jobs with BullMQ</b>
<b>Queue</b> (producer adds jobs), <b>Worker</b> (separate process, consumes with concurrency), <b>retries with exponential backoff</b>, <b>delayed jobs</b>, <b>repeatable (cron) jobs</b>, <b>priorities</b>, <b>rate limits</b>, failed job inspection (Bull Board dashboard).
Job handlers must be <b>idempotent</b>, because a job can be delivered more than once. Use a <b>jobId</b> to deduplicate.
Run workers as <b>separate deployments</b> so they scale independently from the API.

<b>6) Typical flow : order placed</b>
API saves the order, adds jobs <b>send-confirmation-email</b> and <b>generate-invoice-pdf</b> to the queue, and returns 201 immediately. Workers send the email and create the PDF. If the email provider is down, the job <b>retries with backoff</b>.

<b>7) Scheduled tasks</b>
<b>node-cron</b> runs in every instance (duplicates when you scale). Prefer <b>BullMQ repeatable jobs</b>, a distributed lock, or Kubernetes CronJobs so each run happens <b>once</b>.

<b>8) Sessions</b>
If you use cookie sessions (express-session) store them in <b>Redis (connect-redis)</b> so any instance can read them. With JWT you mostly do not need server sessions.

<b>9) Pub/Sub and real time</b>
Redis pub/sub connects multiple Socket.IO instances (Redis adapter). Pub/sub messages are <b>not persisted</b>. Use <b>Streams or Kafka</b> if you need durability.

<b>10) Redis client</b>
<b>ioredis</b> (common, great with BullMQ) or the official <b>node-redis</b>. One shared connection per process, handle the error event, and set reconnect strategy.`,
          code1: `// --------------- Ex1 : Redis connection (ioredis) ---------------
// npm i ioredis bullmq
const Redis = require('ioredis');
const redis = new Redis(process.env.REDIS_URL, { maxRetriesPerRequest: null });   // null is required by BullMQ workers
redis.on('error', (e) => console.error('Redis error', e.message));

// --------------- Ex2 : Cache-aside helper ---------------
async function cached(key, ttlSeconds, loader) {
  const hit = await redis.get(key);
  if (hit) return JSON.parse(hit);

  const value = await loader();
  if (value !== null && value !== undefined) {
    const jitter = Math.floor(Math.random() * 30);                       // avoid mass expiry
    await redis.set(key, JSON.stringify(value), 'EX', ttlSeconds + jitter);
  } else {
    await redis.set(key, 'null', 'EX', 30);                              // short negative cache
  }
  return value;
}

exports.getProduct = (id) =>
  cached('product:' + id, 300, () => Product.findById(id).lean());

exports.updateProduct = async (id, data) => {
  const updated = await Product.findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean();
  await redis.del('product:' + id);                                      // invalidate after write
  return updated;
};

// --------------- Ex3 : Stampede protection with a short lock ---------------
async function cachedWithLock(key, ttl, loader) {
  const hit = await redis.get(key);
  if (hit) return JSON.parse(hit);

  const lockKey = 'lock:' + key;
  const gotLock = await redis.set(lockKey, '1', 'EX', 10, 'NX');         // only one request rebuilds
  if (!gotLock) {
    await new Promise((r) => setTimeout(r, 100));
    return cachedWithLock(key, ttl, loader);                             // retry reading cache
  }
  try {
    const value = await loader();
    await redis.set(key, JSON.stringify(value), 'EX', ttl);
    return value;
  } finally {
    await redis.del(lockKey);
  }
}

// --------------- Ex4 : Atomic counter for rate limit or stock-like counters ---------------
const count = await redis.incr('rl:' + req.ip);
if (count === 1) await redis.expire('rl:' + req.ip, 60);
if (count > 100) throw new AppError('Too many requests', 429, 'RATE_LIMIT');

// --------------- Ex5 : BullMQ queue (producer in the API) ---------------
const { Queue, Worker, QueueEvents } = require('bullmq');
const connection = redis;

const emailQueue = new Queue('emails', {
  connection,
  defaultJobOptions: {
    attempts: 5,
    backoff: { type: 'exponential', delay: 2000 },
    removeOnComplete: 1000,
    removeOnFail: 5000,
  },
});

// after saving the order
await emailQueue.add('order-confirmation',
  { orderId: order.id, to: user.email },
  { jobId: 'order-confirmation-' + order.id });            // same id = no duplicate job

// --------------- Ex6 : Worker (separate process: node worker.js) ---------------
const worker = new Worker('emails', async (job) => {
  if (job.name === 'order-confirmation') {
    const order = await Order.findById(job.data.orderId).lean();
    await mailer.send({ to: job.data.to, subject: 'Order ' + order._id + ' confirmed', html: renderEmail(order) });
  }
}, { connection, concurrency: 10 });

worker.on('failed', (job, err) => console.error('Job failed', job?.id, err.message));
worker.on('completed', (job) => console.log('Job done', job.id));

// --------------- Ex7 : Repeatable (scheduled) job, runs once across all instances ---------------
await emailQueue.add('daily-report', {}, { repeat: { pattern: '0 8 * * *' }, jobId: 'daily-report' });   // 8 AM

// --------------- Ex8 : Email with Nodemailer ---------------
// npm i nodemailer
const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST, port: 587, secure: false,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});
// await transporter.sendMail({ from: 'shop@example.com', to, subject, html });

// --------------- Ex9 : Sessions in Redis (only if you use cookie sessions) ---------------
// const session = require('express-session');
// const { RedisStore } = require('connect-redis');
// app.use(session({ store: new RedisStore({ client: redis }), secret: process.env.SESSION_SECRET,
//   resave: false, saveUninitialized: false, cookie: { httpOnly: true, secure: true, sameSite: 'lax', maxAge: 86400000 } }));`
        }
      ]
    },
    {
      id: 14,
      title: "testing Node and Express APIs (Jest/node:test, Supertest, mocking, in-memory MongoDB)",
      note: [
        {
          interview: `Test pyramid: many <b>unit tests</b> (services, utils with mocked dependencies), fewer <b>integration tests</b> (routes with <b>Supertest</b> and a real or in-memory <b>MongoDB</b>), and few <b>end-to-end tests</b>. Export the <b>Express app separately from app.listen</b> so Supertest can start it. Use <b>mongodb-memory-server</b> or <b>Testcontainers</b> for DB tests, mock <b>external HTTP</b> (nock/msw), and keep tests <b>independent, deterministic and fast</b>. Measure <b>coverage</b>, but focus on behaviour.`,
          definition: `A <b>unit test</b> checks one piece in isolation (dependencies faked). An <b>integration test</b> checks components working together (route + service + DB). A <b>mock</b> replaces a dependency and records calls, a <b>stub</b> returns canned data, a <b>fake</b> is a simple working implementation (in-memory repo).`,
          text1: `<b>1) Tools</b>
<b>Jest</b> (most common, built-in mocking and coverage), <b>Vitest</b> (fast, Jest-compatible), <b>node:test</b> (built-in runner, no dependency), <b>Mocha + Chai</b> (older style). <b>Supertest</b> for HTTP assertions. <b>nock</b> or <b>msw</b> to mock outgoing HTTP. <b>mongodb-memory-server</b> for a throwaway MongoDB.

<b>2) What to test</b>
<b>Services</b> : business rules, edge cases, error paths (out of stock, duplicate, unauthorized).
<b>Routes</b> : status codes, validation errors (422), auth (401/403), response shape, pagination.
<b>Middleware</b> : auth, validation, error handler.
<b>Repository/model queries</b> : integration with a real database (important for indexes, aggregation pipelines, transactions which need a replica set).

<b>3) Good practices</b>
Arrange, Act, Assert. One behaviour per test. Names that describe behaviour ("returns 409 when stock is insufficient"). <b>Reset DB state</b> between tests. Avoid sharing state. <b>No real network, no real time</b> (use fake timers). Do not test implementation details or libraries.

<b>4) Test data</b>
<b>Factories/builders</b> (createUser(overrides)) instead of giant fixtures. Seed only what the test needs.

<b>5) Testing auth</b>
Create a helper that registers or directly signs a JWT for a test user, then sends <b>Authorization: Bearer</b> in Supertest requests.

<b>6) Mocking in Jest</b>
<b>jest.fn()</b>, <b>jest.mock('module')</b>, <b>jest.spyOn</b>, <b>jest.useFakeTimers()</b>. Mock at the boundary (HTTP clients, payment gateway, email), not everything.

<b>7) CI</b>
Run <b>lint, unit tests, integration tests, security audit</b> on every pull request. Use <b>docker services</b> (mongo, redis) in CI. Fail the build on coverage drop if your team agrees on thresholds.

<b>8) Contract and E2E</b>
<b>Contract tests (Pact)</b> between React and API or between microservices. <b>E2E</b> with <b>Playwright or Cypress</b> for a few critical flows (login, checkout).

<b>9) Load testing</b>
<b>k6, autocannon, Artillery</b> to find limits and regressions before production.`,
          code1: `// --------------- Ex1 : Jest config and scripts ---------------
// package.json
// "scripts": { "test": "jest --runInBand", "test:cov": "jest --coverage" }
// "jest": { "testEnvironment": "node", "setupFilesAfterEach": [], "coverageThreshold": { "global": { "lines": 70 } } }

// --------------- Ex2 : Unit test of a service with mocked repository ---------------
// order.service.test.js
const orderService = require('./order.service');
jest.mock('./order.repository');
jest.mock('../product/product.repository');
const orderRepository = require('./order.repository');
const productRepository = require('../product/product.repository');

describe('orderService.createOrder', () => {
  beforeEach(() => jest.clearAllMocks());

  it('creates an order with prices taken from the database', async () => {
    orderRepository.findByIdempotencyKey.mockResolvedValue(null);
    productRepository.findByIds.mockResolvedValue([{ id: 'p1', name: 'Phone', price: 100, stock: 5 }]);
    orderRepository.create.mockImplementation(async (o) => ({ id: 'o1', ...o }));

    const order = await orderService.createOrder('u1', { items: [{ productId: 'p1', quantity: 2, price: 1 }] }, 'key-1');

    expect(order.total).toBe(200);                         // client price (1) ignored
    expect(order.status).toBe('PENDING');
  });

  it('throws 409 when stock is not enough', async () => {
    orderRepository.findByIdempotencyKey.mockResolvedValue(null);
    productRepository.findByIds.mockResolvedValue([{ id: 'p1', name: 'Phone', price: 100, stock: 1 }]);

    await expect(orderService.createOrder('u1', { items: [{ productId: 'p1', quantity: 2 }] }, 'k2'))
      .rejects.toMatchObject({ statusCode: 409, code: 'OUT_OF_STOCK' });
  });

  it('returns the earlier order for a repeated idempotency key', async () => {
    orderRepository.findByIdempotencyKey.mockResolvedValue({ id: 'old' });
    const order = await orderService.createOrder('u1', { items: [] }, 'same');
    expect(order.id).toBe('old');
    expect(orderRepository.create).not.toHaveBeenCalled();
  });
});

// --------------- Ex3 : Integration test with Supertest and in-memory MongoDB ---------------
// npm i -D jest supertest mongodb-memory-server
const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');                       // app WITHOUT listen()

let mongod;
beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
});
afterEach(async () => {
  const collections = await mongoose.connection.db.collections();
  for (const c of collections) await c.deleteMany({});   // clean state per test
});
afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

describe('POST /api/auth/register and login', () => {
  it('registers then logs in', async () => {
    await request(app).post('/api/auth/register')
      .send({ name: 'Anand', email: 'a@test.com', password: 'Password@123' })
      .expect(201);

    const res = await request(app).post('/api/auth/login')
      .send({ email: 'a@test.com', password: 'Password@123' })
      .expect(200);

    expect(res.body.accessToken).toBeDefined();
    expect(res.headers['set-cookie'][0]).toContain('HttpOnly');
  });

  it('returns 422 for invalid email', async () => {
    const res = await request(app).post('/api/auth/register')
      .send({ name: 'A', email: 'bad', password: 'x' })
      .expect(422);
    expect(res.body.code).toBe('VALIDATION_ERROR');
  });
});

// --------------- Ex4 : Authenticated request helper ---------------
const jwt = require('jsonwebtoken');
const tokenFor = (user) => jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET,
  { expiresIn: '15m', issuer: 'shop-api', audience: 'shop-web' });

it('returns 401 without token and 200 with token', async () => {
  await request(app).get('/api/orders').expect(401);
  await request(app).get('/api/orders').set('Authorization', 'Bearer ' + tokenFor(user)).expect(200);
});

// --------------- Ex5 : Mock an external HTTP call with nock ---------------
const nock = require('nock');
nock('https://api.payment-provider.example.com').post('/v1/charges').reply(200, { transactionId: 't1', status: 'SUCCESS' });

// --------------- Ex6 : Fake timers (retry or expiry logic) ---------------
jest.useFakeTimers();
const p = retry(failingThenSucceeding, { retries: 2, baseDelay: 100 });
await jest.advanceTimersByTimeAsync(1000);
await expect(p).resolves.toBe('ok');
jest.useRealTimers();

// --------------- Ex7 : node:test (no dependencies) ---------------
const test = require('node:test');
const assert = require('node:assert/strict');
test('adds numbers', () => { assert.equal(add(2, 3), 5); });
// run with : node --test

// --------------- Ex8 : Load test quickly with autocannon ---------------
// npx autocannon -c 100 -d 20 http://localhost:3000/api/products`
        }
      ]
    },
    {
      id: 15,
      title: "real time with WebSockets and Socket.IO (rooms, auth, scaling with Redis)",
      note: [
        {
          interview: `<b>WebSocket</b> gives a <b>persistent, full-duplex</b> connection between browser and server, ideal for chat, live order tracking, notifications and dashboards. <b>Socket.IO</b> adds <b>auto reconnect, rooms, namespaces, acknowledgements, fallback to polling</b>. Authenticate during the <b>handshake</b> (JWT), join users to <b>rooms</b> (user:123, order:55), and scale to many instances with the <b>Redis adapter</b>. Alternatives: <b>Server-Sent Events (SSE)</b> for one-way server to client updates, and <b>polling</b> for simple cases.`,
          definition: `A WebSocket starts as an HTTP request with an <b>Upgrade</b> header and then becomes a long-lived TCP connection. A <b>room</b> is a named group of sockets, emitting to a room delivers the message to all its members. With multiple servers, a <b>pub/sub adapter</b> forwards emits so users on other instances also receive them.`,
          text1: `<b>1) When to use what</b>
<b>WebSocket/Socket.IO</b> : two-way, low latency (chat, collaboration, games).
<b>SSE</b> : one-way server push over plain HTTP, simple, auto reconnect (notifications, live feed).
<b>Long/short polling</b> : easiest, higher load, fine for slow updates.
<b>Webhooks</b> : server to server events.

<b>2) Real time example in our shop</b>
User places an order, then the React page subscribes to <b>order:ID</b>. When payment-service or an admin updates the status, the API emits <b>order:status</b> to that room, and the UI updates without refresh.

<b>3) Authentication</b>
Verify the <b>JWT in the handshake</b> (io.use middleware, token sent in auth option, not in the URL). Reject unauthenticated sockets. Join the user's private room <b>user:ID</b>. Check authorization before joining sensitive rooms (the user must own the order).

<b>4) Events and acknowledgements</b>
Define a clear <b>event naming and payload contract</b>. Use <b>ack callbacks</b> for request/response style. Validate every incoming payload, sockets are an attack surface too. Add <b>rate limiting per socket</b>.

<b>5) Scaling</b>
Each connection holds memory and a file descriptor. Raise OS limits. Use <b>@socket.io/redis-adapter</b> so emits reach all instances. If you allow long polling fallback, you need <b>sticky sessions</b>, or force <b>transports: ['websocket']</b> to avoid that. Put Nginx/ALB with <b>WebSocket support and long timeouts</b> in front. Send <b>heartbeats</b> (Socket.IO does ping/pong).

<b>6) Delivery guarantees</b>
Socket.IO is <b>at-most-once</b> by default, messages can be lost during a disconnect. For important data, persist it (DB) and let the client <b>fetch missed items on reconnect</b>, or use connection state recovery. Never treat the socket as the source of truth.

<b>7) Common issues</b>
Memory leaks from listeners, missing cleanup on disconnect, CORS settings for sockets, proxies without upgrade headers, broadcasting large payloads to huge rooms.

<b>8) Emitting from REST or workers</b>
Business code (service layer or a Kafka/Redis consumer) calls an <b>emitter</b> abstraction. With the Redis adapter or @socket.io/redis-emitter even a separate worker process can emit.`,
          code1: `// --------------- Ex1 : Socket.IO server with JWT auth and rooms ---------------
// npm i socket.io @socket.io/redis-adapter
const http = require('node:http');
const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');

const httpServer = http.createServer(app);
const io = new Server(httpServer, {
  cors: { origin: allowedOrigins, credentials: true },
  transports: ['websocket'],                       // avoids sticky sessions requirement
  maxHttpBufferSize: 1e5,                          // 100 KB message limit
});

// authentication during handshake
io.use((socket, next) => {
  try {
    const token = socket.handshake.auth?.token;
    const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
    socket.user = { id: payload.sub, role: payload.role };
    next();
  } catch (e) {
    next(new Error('unauthorized'));
  }
});

io.on('connection', (socket) => {
  socket.join('user:' + socket.user.id);           // private room for notifications

  socket.on('order:subscribe', async (orderId, ack) => {
    const order = await Order.findById(orderId).select('userId').lean();
    if (!order || order.userId.toString() !== socket.user.id) return ack?.({ ok: false });   // ownership check
    socket.join('order:' + orderId);
    ack?.({ ok: true });
  });

  socket.on('disconnect', (reason) => console.log('socket closed', socket.id, reason));
});

httpServer.listen(3000);

// --------------- Ex2 : Emit from business code (service layer) ---------------
// realtime.js
let ioInstance;
exports.init = (io) => { ioInstance = io; };
exports.orderStatusChanged = (order) => {
  ioInstance?.to('order:' + order.id).emit('order:status', { orderId: order.id, status: order.status });
  ioInstance?.to('user:' + order.userId).emit('notification', { type: 'ORDER_UPDATE', orderId: order.id });
};

// order.service.js
await order.save();
realtime.orderStatusChanged(order);                // after the DB write succeeded

// --------------- Ex3 : Scale across instances with the Redis adapter ---------------
const { createAdapter } = require('@socket.io/redis-adapter');
const pubClient = new Redis(process.env.REDIS_URL);
const subClient = pubClient.duplicate();
io.adapter(createAdapter(pubClient, subClient));

// --------------- Ex4 : React client ---------------
// import { io } from 'socket.io-client';
// const socket = io('https://api.shop.com', { auth: { token: accessToken }, transports: ['websocket'] });
// socket.emit('order:subscribe', orderId, (res) => console.log(res.ok));
// socket.on('order:status', (data) => setStatus(data.status));
// return () => { socket.off('order:status'); socket.disconnect(); };   // cleanup in useEffect

// --------------- Ex5 : Server-Sent Events (simple one-way push) ---------------
app.get('/api/stream/orders', authenticate, (req, res) => {
  res.set({ 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
  res.flushHeaders();

  const send = (data) => res.write('data: ' + JSON.stringify(data) + '\\n\\n');
  const heartbeat = setInterval(() => res.write(': ping\\n\\n'), 25000);
  bus.on('order:update:' + req.user.id, send);

  req.on('close', () => {                            // always clean up
    clearInterval(heartbeat);
    bus.off('order:update:' + req.user.id, send);
  });
});
// client : const es = new EventSource('/api/stream/orders');

// --------------- Ex6 : Nginx snippet for WebSocket proxying ---------------
// location /socket.io/ {
//   proxy_pass http://node_backend;
//   proxy_http_version 1.1;
//   proxy_set_header Upgrade $http_upgrade;
//   proxy_set_header Connection "upgrade";
//   proxy_read_timeout 3600s;
// }`
        }
      ]
    },
    {
      id: 16,
      title: "MongoDB fundamentals: documents, BSON, CRUD and query operators",
      note: [
        {
          interview: `<b>MongoDB</b> is a <b>document-oriented NoSQL database</b> that stores <b>JSON-like BSON documents</b> in <b>collections</b>, with a <b>flexible schema</b>, <b>rich query language</b>, <b>secondary indexes</b>, <b>aggregation framework</b>, <b>replication</b> and <b>sharding</b>. Every document has a unique <b>_id</b> (ObjectId by default). It is strong for <b>hierarchical, evolving data</b> and high write/read throughput, and weaker for <b>complex multi-table joins</b> and heavy multi-document transactions (though transactions are supported).`,
          definition: `<b>BSON</b> is Binary JSON, with extra types (<b>ObjectId, Date, Decimal128, Int32/Int64, BinData</b>). An <b>ObjectId</b> is 12 bytes: <b>timestamp (4) + random (5) + counter (3)</b>, so it is roughly time-ordered and unique without a central counter. Max document size is <b>16 MB</b>.`,
          text1: `<b>1) SQL to MongoDB terms</b>
Database = database, <b>Table = collection</b>, <b>Row = document</b>, <b>Column = field</b>, <b>Join = $lookup / embedding</b>, <b>Primary key = _id</b>, <b>Index = index</b>, <b>GROUP BY = $group</b>.

<b>2) CRUD methods</b>
<b>Create</b> : insertOne, insertMany. <b>Read</b> : find, findOne, countDocuments, distinct. <b>Update</b> : updateOne, updateMany, replaceOne, findOneAndUpdate (atomic, returns doc). <b>Delete</b> : deleteOne, deleteMany.
Single-document operations are <b>atomic</b>, even when they modify nested fields and arrays. This is why embedding is powerful.

<b>3) Query operators</b>
<b>Comparison</b> : $eq, $ne, $gt, $gte, $lt, $lte, $in, $nin.
<b>Logical</b> : $and, $or, $not, $nor.
<b>Element</b> : $exists, $type.
<b>Array</b> : $all, $elemMatch, $size.
<b>Evaluation</b> : $regex, $expr, $text.
Dot notation for nested fields : "address.city". Projection chooses returned fields. <b>sort, limit, skip</b> for paging (skip is slow for large offsets, use range queries on an indexed field).

<b>4) Update operators</b>
<b>$set, $unset, $inc, $mul, $min, $max, $rename, $currentDate</b>. Arrays : <b>$push, $addToSet, $pull, $pop</b>, with modifiers <b>$each, $slice, $sort</b>. Positional : <b>$ (first match), $[] (all), $[identifier] with arrayFilters</b>.
<b>Upsert</b> : update with upsert: true inserts if no match. Use a <b>unique index</b> to make upserts safe under concurrency.
Never replace a whole document if you only need to change one field (lost update risk). Use update operators.

<b>5) Atomic patterns</b>
Stock deduction : updateOne({ _id, stock: { $gte: qty } }, { $inc: { stock: -qty } }). If modifiedCount is 0, there was not enough stock. This is <b>atomic and race free</b> without transactions.

<b>6) Data types to remember</b>
Money : <b>Decimal128</b> or integers in the smallest unit (paise/cents). Never floating point doubles for exact money. Dates are stored in <b>UTC</b>. Use ObjectId for references.

<b>7) Write concern and read concern (short)</b>
<b>w: 1</b> (primary acknowledged), <b>w: 'majority'</b> (replicated to most nodes, safe against failover). <b>j: true</b> journal. Read preference <b>primary, secondary, nearest</b> trades freshness for load distribution.

<b>8) Tools</b>
<b>mongosh</b> (shell), <b>MongoDB Compass</b> (GUI), <b>Atlas</b> (managed cloud), <b>mongodump/mongorestore</b>, <b>mongoimport/export</b>.

<b>9) When MongoDB is a good fit</b>
Content/catalog, user profiles, event logs, IoT, real-time analytics, rapidly changing schemas. <b>Consider SQL</b> for strongly relational data with many cross-entity transactions (accounting, banking).`,
          code1: `// --------------- Ex1 : mongosh CRUD ---------------
use shop

db.products.insertOne({
  sku: 'SKU-1', name: 'Phone', price: NumberDecimal('19999.00'),
  stock: 10, tags: ['mobile', '5g'], specs: { ram: 8, storage: 128 }, createdAt: new Date()
})

db.products.insertMany([
  { sku: 'SKU-2', name: 'Laptop', price: 55000, stock: 4, tags: ['computer'] },
  { sku: 'SKU-3', name: 'Mouse', price: 499, stock: 100, tags: ['accessory'] }
])

// --------------- Ex2 : Queries ---------------
db.products.find({ price: { $gte: 500, $lte: 60000 }, tags: 'mobile' })
db.products.find({ $or: [{ stock: 0 }, { active: false }] }, { name: 1, price: 1, _id: 0 })
db.products.find({ 'specs.ram': { $gte: 8 } }).sort({ price: -1 }).limit(5)
db.products.find({ tags: { $all: ['mobile', '5g'] } })
db.orders.find({ items: { $elemMatch: { productId: ObjectId('...'), quantity: { $gt: 2 } } } })
db.products.countDocuments({ stock: { $gt: 0 } })

// --------------- Ex3 : Updates ---------------
db.products.updateOne({ sku: 'SKU-1' }, { $set: { price: 18999 }, $currentDate: { updatedAt: true } })
db.products.updateMany({ stock: 0 }, { $set: { active: false } })
db.products.updateOne({ sku: 'SKU-1' }, { $push: { tags: { $each: ['new', 'sale'] } } })
db.products.updateOne({ sku: 'SKU-1' }, { $addToSet: { tags: 'sale' } })      // no duplicates
db.products.updateOne({ sku: 'SKU-1' }, { $pull: { tags: 'sale' } })

// update one element of an array with arrayFilters
db.orders.updateOne(
  { _id: orderId },
  { $set: { 'items.$[it].status': 'SHIPPED' } },
  { arrayFilters: [{ 'it.productId': productId }] }
)

// --------------- Ex4 : Atomic stock deduction (no race condition) ---------------
const res = db.products.updateOne(
  { _id: productId, stock: { $gte: qty } },       // condition and update are one atomic operation
  { $inc: { stock: -qty } }
)
if (res.modifiedCount === 0) { /* out of stock */ }

// findOneAndUpdate returns the document
db.counters.findOneAndUpdate({ _id: 'invoice' }, { $inc: { seq: 1 } }, { upsert: true, returnDocument: 'after' })

// --------------- Ex5 : Upsert with unique index ---------------
db.carts.createIndex({ userId: 1 }, { unique: true })
db.carts.updateOne({ userId }, { $setOnInsert: { createdAt: new Date() }, $inc: { itemCount: 1 } }, { upsert: true })

// --------------- Ex6 : Delete ---------------
db.sessions.deleteMany({ expiresAt: { $lt: new Date() } })

// --------------- Ex7 : Using the Node.js native driver ---------------
const { MongoClient, ObjectId } = require('mongodb');
const client = new MongoClient(process.env.MONGO_URI, { maxPoolSize: 50, serverSelectionTimeoutMS: 5000 });
await client.connect();                              // create ONE client per process and reuse it
const products = client.db('shop').collection('products');

const list = await products.find({ stock: { $gt: 0 } }).project({ name: 1, price: 1 }).sort({ price: 1 }).limit(10).toArray();
const one = await products.findOne({ _id: new ObjectId(id) });
const r = await products.updateOne({ _id: new ObjectId(id), stock: { $gte: 1 } }, { $inc: { stock: -1 } });`
        }
      ]
    },
    {
      id: 17,
      title: "MongoDB data modeling: embedding vs referencing and schema design patterns",
      note: [
        {
          interview: `In MongoDB you model for your <b>queries</b>, not for normalization. <b>Embed</b> data that is <b>read together, has a one-to-few relationship, and is owned by the parent</b> (order items, addresses). <b>Reference</b> data that is <b>shared, large, unbounded or changes independently</b> (user to orders, product catalog). Avoid <b>unbounded arrays</b> (16 MB limit, slow updates). Use patterns: <b>subset, bucket, computed, extended reference, outlier, schema versioning, polymorphic</b>.`,
          definition: `<b>Embedding</b> stores related data <b>inside one document</b> (fast single read, atomic update, possible duplication). <b>Referencing</b> stores the <b>_id</b> of another document and uses a second query or <b>$lookup</b> to join (normalized, more reads). The right choice depends on <b>access patterns, cardinality, and update frequency</b>.`,
          text1: `<b>1) Decision guide</b>
<b>Embed when</b> : 1-to-1 or 1-to-few, data always read together, child has no life without the parent, child data rarely changes on its own.
<b>Reference when</b> : 1-to-many with large or growing children, many-to-many, data accessed independently, high write rate on the child, size can exceed 16 MB.
<b>Hybrid</b> : embed a <b>snapshot</b> of fields you need for display and keep the reference id (extended reference pattern).

<b>2) Examples in our shop</b>
<b>Order</b> : embed <b>items</b> (with product name and price snapshot) and shipping address. Reference <b>userId</b>. (Order history must not change when the catalog changes.)
<b>Product reviews</b> : thousands per product, so <b>reference</b> (separate reviews collection) and keep <b>avgRating and reviewCount</b> inside product (computed pattern).
<b>Cart</b> : embed items in one cart document per user.
<b>User addresses</b> : embed (a few per user).
<b>Blog comments</b> : if few, embed. If thousands, reference.

<b>3) Anti-patterns</b>
<b>Unbounded arrays</b> (push forever), <b>massive documents</b> read but mostly unused, <b>too many collections</b> or deep joins by $lookup (means you modeled like SQL), <b>storing everything in one collection with no type or index plan</b>, <b>large $in lists</b>, using <b>skip</b> for deep pagination, relying on transactions for everyday operations (a sign of poor modeling).

<b>4) Key schema design patterns</b>
<b>Subset pattern</b> : keep only the most used part in the main doc (last 10 reviews embedded, the rest in another collection).
<b>Extended reference</b> : copy a few fields of the referenced doc (userName, productName) to avoid joins.
<b>Computed pattern</b> : precompute totals, counts, averages on write (or periodically) instead of calculating on every read.
<b>Bucket pattern</b> : group time-series or high-volume events into <b>buckets</b> (one document per device per hour). Or use native <b>time series collections</b>.
<b>Outlier pattern</b> : handle the few huge documents (a celebrity with 10 million followers) with an overflow flag and separate storage.
<b>Schema versioning</b> : <b>schemaVersion</b> field so old and new document shapes coexist during migrations.
<b>Polymorphic pattern</b> : different shapes in one collection (payment methods: card, UPI) with a <b>type</b> field.
<b>Attribute pattern</b> : store varying attributes as an array of key/value pairs so they can share one index.

<b>5) Duplication and consistency</b>
Duplicated fields can become stale. Accept it for <b>immutable snapshots</b> (order price). For mutable data, update copies using background jobs or change streams, or reference instead.

<b>6) Identifiers</b>
ObjectId for most cases, <b>UUID</b> when ids are generated across systems. Keep references as the same type everywhere.

<b>7) Design process</b>
List <b>use cases and queries with frequencies</b> -> decide embed/reference per relationship -> add indexes for the queries -> test with realistic data volume -> revisit as access patterns change.

<b>8) Validation</b>
Even though schema is flexible, use <b>$jsonSchema validation</b> at the collection level (and Mongoose schemas in the app) so bad data cannot enter.`,
          code1: `// --------------- Ex1 : Order document (embedded items with snapshots, referenced user) ---------------
{
  _id: ObjectId('...'),
  userId: ObjectId('...'),                    // reference
  status: 'CONFIRMED',
  items: [                                    // embedded, bounded (max 50 items per order)
    { productId: ObjectId('...'), name: 'Phone', unitPrice: NumberDecimal('19999.00'), quantity: 1 }
  ],
  shippingAddress: { street: '12 MG Road', city: 'Hyderabad', pincode: '500001' },
  totalAmount: NumberDecimal('19999.00'),
  idempotencyKey: 'c0a8-...',
  createdAt: ISODate('2026-12-22T10:00:00Z'),
  schemaVersion: 2
}

// --------------- Ex2 : Product with computed rating and subset of reviews ---------------
{
  _id: ObjectId('...'),
  sku: 'SKU-1',
  name: 'Phone',
  price: NumberDecimal('19999.00'),
  rating: { avg: 4.4, count: 1280 },          // computed pattern, updated on each new review
  recentReviews: [                            // subset pattern (last 5 only)
    { reviewId: ObjectId('...'), userName: 'Ravi', stars: 5, text: 'Great', at: ISODate('...') }
  ]
}
// reviews collection holds ALL reviews (reference by productId)
// { _id, productId, userId, userName, stars, text, createdAt }   index : { productId: 1, createdAt: -1 }

// --------------- Ex3 : Update computed rating atomically when a review is added ---------------
db.products.updateOne(
  { _id: productId },
  [
    { $set: {
        'rating.count': { $add: ['$rating.count', 1] },
        'rating.avg': {
          $divide: [
            { $add: [{ $multiply: ['$rating.avg', '$rating.count'] }, newStars] },
            { $add: ['$rating.count', 1] }
          ]
        }
    } }
  ]
)

// --------------- Ex4 : Bucket pattern for IoT or tracking data ---------------
{
  deviceId: 'd-1',
  hour: ISODate('2026-12-22T10:00:00Z'),
  count: 3,
  readings: [{ t: 0, temp: 31.2 }, { t: 60, temp: 31.4 }, { t: 120, temp: 31.1 }],
  avgTemp: 31.23
}
db.readings.updateOne(
  { deviceId: 'd-1', hour: hourStart, count: { $lt: 200 } },       // bucket size limit
  { $push: { readings: { t: sec, temp } }, $inc: { count: 1, sum: temp } },
  { upsert: true }
)

// --------------- Ex5 : Polymorphic payment methods in one collection ---------------
{ userId, type: 'CARD', last4: '4242', gatewayToken: 'tok_1' }
{ userId, type: 'UPI', upiHandle: 'anand@bank' }

// --------------- Ex6 : Collection level validation with $jsonSchema ---------------
db.createCollection('products', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['sku', 'name', 'price', 'stock'],
      properties: {
        sku: { bsonType: 'string', minLength: 3 },
        name: { bsonType: 'string' },
        price: { bsonType: ['decimal', 'double', 'int', 'long'], minimum: 0 },
        stock: { bsonType: 'int', minimum: 0 }
      }
    }
  },
  validationLevel: 'strict',
  validationAction: 'error'
})

// --------------- Ex7 : Time series collection (native) ---------------
db.createCollection('sensor_data', {
  timeseries: { timeField: 'ts', metaField: 'deviceId', granularity: 'minutes' },
  expireAfterSeconds: 60 * 60 * 24 * 90         // auto delete after 90 days
})

// --------------- Ex8 : Schema versioning migration (lazy upgrade on read or script) ---------------
db.orders.updateMany(
  { schemaVersion: { $lt: 2 } },
  [{ $set: { schemaVersion: 2, shippingAddress: { street: '$address', city: '$city', pincode: '$pincode' } } },
   { $unset: ['address', 'city', 'pincode'] }]
)`
        }
      ]
    },
    {
      id: 18,
      title: "MongoDB indexes, query performance and explain()",
      note: [
        {
          interview: `Without an index MongoDB does a <b>COLLSCAN</b> (reads every document). An <b>index</b> (B-tree) lets it do an <b>IXSCAN</b>. Key concepts: <b>single field, compound (order follows the ESR rule: Equality, Sort, Range), multikey (arrays), text, geospatial (2dsphere), hashed, TTL, partial, sparse, unique, wildcard</b>. Use <b>explain('executionStats')</b> to check <b>totalDocsExamined vs nReturned</b>. A <b>covered query</b> reads only the index. Every index <b>slows writes and uses RAM</b>, so index for real queries only.`,
          definition: `A <b>compound index</b> {userId:1, createdAt:-1} supports queries on <b>userId</b> and on <b>userId + createdAt</b>, but not on createdAt alone (the <b>prefix rule</b>). The <b>query planner</b> picks a winning plan by trial and caches it. A <b>covered query</b> is satisfied entirely by the index, with <b>no document fetch</b>.`,
          text1: `<b>1) Index types</b>
<b>Single field</b> : { email: 1 }.
<b>Compound</b> : multiple fields, order matters.
<b>Multikey</b> : created automatically on array fields (one entry per element). A compound index can have only <b>one array field</b>.
<b>Text</b> : basic full text search. For serious search use <b>Atlas Search</b> or Elasticsearch.
<b>2dsphere</b> : geospatial (near me queries, $geoWithin, $nearSphere).
<b>Hashed</b> : for hashed shard keys and equality only.
<b>TTL</b> : auto deletes documents after a time (sessions, OTPs, logs) using expireAfterSeconds on a Date field.
<b>Unique</b> : enforces uniqueness (email, orderId in payments).
<b>Partial</b> : index only documents matching a filter (smaller, faster). <b>Sparse</b> : skips documents without the field.
<b>Wildcard</b> : for dynamic attribute names.

<b>2) The ESR rule for compound indexes</b>
Order fields as <b>Equality first, then Sort, then Range</b>. Example query : find orders of a user with status, sorted by createdAt, with createdAt range -> index { userId:1, status:1, createdAt:-1 }.

<b>3) Reading explain output</b>
<b>stage</b> : IXSCAN (good), COLLSCAN (bad on large collections), FETCH, SORT (in-memory sort, limited to 100 MB, bad), PROJECTION_COVERED.
<b>nReturned, totalKeysExamined, totalDocsExamined, executionTimeMillis</b>. Healthy ratio : docsExamined close to nReturned.
<b>rejectedPlans</b> shows alternatives.
A <b>SORT stage</b> means the index did not provide the order, so fix the index.

<b>4) Practical rules</b>
Index fields used in <b>filters, sorts and joins ($lookup foreignField)</b>. Prefer compound indexes over many single ones. Remove <b>unused and redundant</b> indexes (<b>$indexStats</b>). A prefix of a compound index makes a separate index on that prefix redundant.
Build indexes on large collections in <b>rolling fashion</b> (Atlas does this) because builds consume resources.
Keep the <b>working set (hot data and indexes) in RAM</b>.
<b>Regex</b> : only anchored prefix regex (^abc) with a case-sensitive index can use an index efficiently. Contains-regex scans.
<b>$or</b> : each clause should have its own index. <b>$ne, $nin, $not</b> are weakly selective.
<b>skip(100000)</b> is slow because it walks index entries, use range pagination (createdAt/ _id less than last seen).
Use <b>projection</b> and <b>lean</b> to reduce data transfer.

<b>5) Profiling and monitoring</b>
<b>Database profiler</b> (slowms), Atlas Performance Advisor, <b>mongostat</b>, <b>mongotop</b>, <b>currentOp</b>, serverStatus, connection counts, replication lag, cache eviction.

<b>6) Collation and case insensitive search</b>
Use a <b>collation</b> index (locale en, strength 2) or store a normalized lowercase field.

<b>7) Unique index gotchas</b>
Documents missing the field are treated as <b>null</b>, so only one missing allowed. Use a <b>partial unique index</b> for optional fields. Multi-tenant uniqueness : include tenantId in a compound unique index.

<b>8) Index key size</b>
Keys must be reasonably small, do not index huge strings.`,
          code1: `// --------------- Ex1 : Create indexes ---------------
db.users.createIndex({ email: 1 }, { unique: true })
db.orders.createIndex({ userId: 1, createdAt: -1 })                          // my orders, newest first
db.orders.createIndex({ userId: 1, status: 1, createdAt: -1 })               // ESR : equality, equality, sort/range
db.orders.createIndex({ userId: 1, idempotencyKey: 1 }, { unique: true })
db.payments.createIndex({ orderId: 1 }, { unique: true })                    // no double charge

db.sessions.createIndex({ createdAt: 1 }, { expireAfterSeconds: 3600 })      // TTL
db.coupons.createIndex({ code: 1 }, { unique: true, partialFilterExpression: { active: true } })

db.products.createIndex({ name: 'text', description: 'text' })               // text search
db.stores.createIndex({ location: '2dsphere' })                              // geo

// --------------- Ex2 : explain to verify index use ---------------
db.orders.find({ userId: uid, status: 'PAID' }).sort({ createdAt: -1 }).limit(10).explain('executionStats')
// look for : winningPlan.stage = LIMIT -> FETCH -> IXSCAN
//            totalDocsExamined close to nReturned
//            NO "SORT" stage (the index provided the order)

// --------------- Ex3 : BAD vs GOOD examples ---------------
db.orders.find({ status: 'PAID' }).sort({ createdAt: -1 })      // needs index { status:1, createdAt:-1 }, else COLLSCAN + in-memory sort
db.products.find({ name: /phone/i })                            // contains regex = COLLSCAN
db.products.find({ name: /^phone/ })                            // anchored, can use index (case sensitive)

// --------------- Ex4 : Covered query (index only, fastest) ---------------
db.users.createIndex({ email: 1, name: 1 })
db.users.find({ email: 'a@test.com' }, { _id: 0, email: 1, name: 1 })   // projection limited to indexed fields

// --------------- Ex5 : Range based pagination instead of skip ---------------
// page 1
db.orders.find({ userId: uid }).sort({ createdAt: -1, _id: -1 }).limit(20)
// next page, using the last item seen
db.orders.find({
  userId: uid,
  $or: [{ createdAt: { $lt: lastCreatedAt } }, { createdAt: lastCreatedAt, _id: { $lt: lastId } }]
}).sort({ createdAt: -1, _id: -1 }).limit(20)
// needs index { userId:1, createdAt:-1, _id:-1 }

// --------------- Ex6 : Find unused and duplicate indexes ---------------
db.orders.aggregate([{ $indexStats: {} }])          // accesses.ops = 0 means never used since restart
db.orders.getIndexes()
db.orders.dropIndex('idx_name')

// --------------- Ex7 : Profiler for slow queries ---------------
db.setProfilingLevel(1, { slowms: 100 })            // log operations slower than 100 ms
db.system.profile.find().sort({ ts: -1 }).limit(5)

// --------------- Ex8 : Partial unique index for optional field ---------------
db.users.createIndex(
  { phone: 1 },
  { unique: true, partialFilterExpression: { phone: { $type: 'string' } } }
)

// --------------- Ex9 : Case insensitive unique email with collation ---------------
db.users.createIndex({ email: 1 }, { unique: true, collation: { locale: 'en', strength: 2 } })

// --------------- Ex10 : Mongoose index definitions and production note ---------------
// orderSchema.index({ userId: 1, createdAt: -1 });
// mongoose autoIndex builds indexes at startup (convenient in dev).
// In production set autoIndex: false and create indexes through migrations/scripts, to avoid heavy builds on app restart.`
        }
      ]
    },
    {
      id: 19,
      title: "MongoDB aggregation framework (pipeline stages, $lookup, $group, facets)",
      note: [
        {
          interview: `The <b>aggregation pipeline</b> processes documents through ordered <b>stages</b>, each transforming the stream: <b>$match, $project, $group, $sort, $limit, $skip, $unwind, $lookup, $addFields, $facet, $bucket, $count, $merge, $out</b>. Put <b>$match and $sort first</b> so indexes are used and data shrinks early. <b>$lookup</b> is a left outer join, useful but costly, so do not model like SQL. Use <b>$facet</b> for results + counts in one call, and <b>allowDiskUse</b> for big sorts/groups (100 MB per-stage memory limit).`,
          definition: `A <b>pipeline</b> is an array of stages. <b>$group</b> aggregates by an <b>_id key</b> with accumulators (<b>$sum, $avg, $min, $max, $push, $addToSet, $first, $last</b>). <b>$unwind</b> deconstructs an array into one document per element. <b>$lookup</b> joins another collection (same database, unsharded foreign collection in older versions).`,
          text1: `<b>1) Order and optimization</b>
<b>$match early</b> (uses indexes), <b>$project/$unset early</b> to drop unneeded fields, <b>$sort + $limit together</b> (top-k optimization), avoid <b>$unwind</b> of huge arrays when you can use array operators ($filter, $map, $reduce, $size). MongoDB reorders some stages automatically, but do not rely on it.
Run <b>explain</b> on aggregations too.

<b>2) Common stages explained</b>
<b>$match</b> : filter (like WHERE).
<b>$group</b> : GROUP BY with accumulators.
<b>$project / $addFields / $set</b> : shape and compute fields.
<b>$unwind</b> : flatten arrays.
<b>$lookup</b> : join. Two forms : simple (localField/foreignField) and pipeline form (let + pipeline, allows conditions).
<b>$facet</b> : run several sub-pipelines on the same input (data + totalCount, or multiple dashboards numbers).
<b>$bucket / $bucketAuto</b> : histogram style grouping.
<b>$setWindowFields</b> : window functions (running totals, rank, moving average).
<b>$merge / $out</b> : write results to a collection (materialized views, reports).
<b>$sample, $count, $sortByCount, $replaceRoot, $graphLookup, $unionWith, $densify</b>.

<b>3) Real time analytics examples (our shop)</b>
Revenue per day, top 10 selling products, orders per status, average order value per city, customer lifetime value, products low in stock, monthly sales report with running total.

<b>4) $lookup guidance</b>
Index the <b>foreignField</b>. Reduce rows before $lookup ($match first). For read-heavy screens, prefer <b>embedding or the extended reference pattern</b> instead of joining on every request. In sharded setups $lookup can be expensive.

<b>5) Memory and limits</b>
Each stage can use <b>100 MB RAM</b>, beyond that use <b>allowDiskUse: true</b>. Output document max 16 MB (for $group with $push of huge arrays this can fail). <b>$facet</b> outputs one document, so it must fit 16 MB, and facet sub-pipelines cannot use indexes after the first stage.

<b>6) Precomputing</b>
For heavy dashboards compute aggregates <b>periodically</b> with $merge into a summary collection, or maintain counters on write (computed pattern). Do not run huge aggregations on the primary during peak time (use a secondary or analytics node).

<b>7) Aggregation vs Mongoose</b>
Aggregation pipelines <b>bypass Mongoose casting</b>, so convert string ids to <b>ObjectId manually</b> (new mongoose.Types.ObjectId(id)). Results are plain objects.

<b>8) Atlas Search / Vector search</b>
Atlas offers <b>$search</b> (Lucene based full-text) and <b>$vectorSearch</b> for AI embeddings, as pipeline stages.`,
          code1: `// --------------- Ex1 : Revenue per day for confirmed orders ---------------
db.orders.aggregate([
  { $match: { status: 'CONFIRMED', createdAt: { $gte: ISODate('2026-12-01'), $lt: ISODate('2027-01-01') } } },
  { $group: {
      _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt', timezone: 'Asia/Kolkata' } },
      orders: { $sum: 1 },
      revenue: { $sum: '$totalAmount' },
      avgOrderValue: { $avg: '$totalAmount' }
  } },
  { $sort: { _id: 1 } }
])

// --------------- Ex2 : Top 10 selling products (unwind embedded items) ---------------
db.orders.aggregate([
  { $match: { status: 'CONFIRMED' } },
  { $unwind: '$items' },
  { $group: {
      _id: '$items.productId',
      name: { $first: '$items.name' },
      unitsSold: { $sum: '$items.quantity' },
      revenue: { $sum: { $multiply: ['$items.unitPrice', '$items.quantity'] } }
  } },
  { $sort: { unitsSold: -1 } },
  { $limit: 10 }
])

// --------------- Ex3 : $lookup (join orders with users) and reshape ---------------
db.orders.aggregate([
  { $match: { status: 'PENDING' } },
  { $lookup: { from: 'users', localField: 'userId', foreignField: '_id', as: 'user' } },
  { $unwind: '$user' },
  { $project: { totalAmount: 1, createdAt: 1, 'user.name': 1, 'user.email': 1 } }
])

// --------------- Ex4 : $lookup with pipeline (filter and project inside the join) ---------------
db.users.aggregate([
  { $match: { _id: userId } },
  { $lookup: {
      from: 'orders',
      let: { uid: '$_id' },
      pipeline: [
        { $match: { $expr: { $eq: ['$userId', '$$uid'] }, status: 'CONFIRMED' } },
        { $sort: { createdAt: -1 } },
        { $limit: 5 },
        { $project: { totalAmount: 1, createdAt: 1 } }
      ],
      as: 'recentOrders'
  } }
])

// --------------- Ex5 : $facet for page data + total count in one query ---------------
db.products.aggregate([
  { $match: { active: true, category: 'ELECTRONICS' } },
  { $facet: {
      items: [{ $sort: { price: 1 } }, { $skip: 0 }, { $limit: 20 }, { $project: { name: 1, price: 1 } }],
      total: [{ $count: 'count' }],
      priceRanges: [{ $bucket: { groupBy: '$price', boundaries: [0, 1000, 10000, 50000, 1000000], default: 'Other',
                                  output: { count: { $sum: 1 } } } }]
  } }
])

// --------------- Ex6 : Running total with window functions ---------------
db.dailySales.aggregate([
  { $setWindowFields: {
      sortBy: { day: 1 },
      output: { runningRevenue: { $sum: '$revenue', window: { documents: ['unbounded', 'current'] } } }
  } }
])

// --------------- Ex7 : Materialized summary with $merge (run by a scheduled job) ---------------
db.orders.aggregate([
  { $match: { status: 'CONFIRMED', createdAt: { $gte: startOfDay } } },
  { $group: { _id: '$userId', spent: { $sum: '$totalAmount' }, orders: { $sum: 1 } } },
  { $merge: { into: 'customer_daily_summary', whenMatched: 'replace', whenNotMatched: 'insert' } }
])

// --------------- Ex8 : Mongoose aggregate (cast ids manually) ---------------
const mongoose = require('mongoose');
const stats = await Order.aggregate([
  { $match: { userId: new mongoose.Types.ObjectId(userId), status: 'CONFIRMED' } },
  { $group: { _id: null, spent: { $sum: '$totalAmount' }, count: { $sum: 1 } } }
]).allowDiskUse(true);

// --------------- Ex9 : Array operators instead of unwind ---------------
db.orders.aggregate([
  { $project: {
      itemCount: { $size: '$items' },
      expensiveItems: { $filter: { input: '$items', as: 'i', cond: { $gte: ['$$i.unitPrice', 10000] } } },
      computedTotal: { $reduce: { input: '$items', initialValue: 0,
                         in: { $add: ['$$value', { $multiply: ['$$this.unitPrice', '$$this.quantity'] }] } } }
  } }
])`
        }
      ]
    },
    {
      id: 20,
      title: "MongoDB transactions, replication, sharding, consistency and backup",
      note: [
        {
          interview: `Single-document writes are <b>atomic</b>. <b>Multi-document ACID transactions</b> are supported on <b>replica sets (4.0+) and sharded clusters (4.2+)</b>, but they are slower and should be the <b>exception</b>. A <b>replica set</b> (1 primary + secondaries) gives <b>high availability and automatic failover</b> via elections. <b>Sharding</b> splits data across shards by a <b>shard key</b> for horizontal scale (choose a key with <b>high cardinality, even distribution, and query isolation</b>). Control durability with <b>write concern</b>, freshness with <b>read concern / read preference</b>.`,
          definition: `<b>Replica set</b> : group of mongod nodes with the same data, <b>oplog</b> (operation log) replicates writes. An <b>election</b> picks a new primary if the primary fails (majority needed, so use <b>3 or 5 voting members</b>). A <b>shard</b> is a replica set holding part of the data, <b>mongos</b> routes queries, <b>config servers</b> store metadata.`,
          text1: `<b>1) Transactions</b>
Needed when several documents must change <b>together or not at all</b> (transfer money, create order + reduce stock in different collections). Use <b>session.withTransaction()</b>, which <b>retries on transient errors</b>.
Cost : more latency, locks, memory, and a <b>60 second default max duration</b>. Keep them <b>short</b>, touch few documents, avoid long reads inside.
First try to <b>remodel</b> (embed) or use <b>atomic operators</b> so a transaction is not required.
Transactions in <b>Mongoose</b> : start a session (connection.startSession()) and pass { session } to every operation. Works only against a replica set (even a single-node replica set in dev).
<b>Write conflicts</b> throw TransientTransactionError, retry.
In <b>microservices</b> you cannot span services, use <b>saga/outbox</b> with eventual consistency (as in your Spring notes).

<b>2) Write concern</b>
<b>w:1</b> primary only. <b>w:'majority'</b> data is on most nodes and survives failover (recommended for important writes, default in newer versions). <b>j:true</b> waits for journal. <b>wtimeout</b> avoids waiting forever.

<b>3) Read concern and preference</b>
<b>readConcern 'local'</b> (default), <b>'majority'</b> (only data acknowledged by majority), <b>'snapshot'</b> (inside transactions). <b>readPreference</b> : primary (default, consistent), primaryPreferred, secondary (may be stale, offloads reads), nearest (lowest latency).
Reading from secondaries after a write can show <b>old data</b> (replication lag), use it for reports and analytics only.

<b>4) Replica set failover</b>
If the primary dies, secondaries elect a new one in seconds. The driver retries writes once (<b>retryWrites=true</b>) and reconnects automatically. Application must handle brief errors. Use a <b>connection string with all members or SRV</b> (mongodb+srv) so the driver discovers the topology.
<b>Rollback</b> can occur for writes acknowledged only by the old primary (w:1), another reason to use majority.

<b>5) Sharding</b>
Use only when <b>one replica set can no longer handle the data size or throughput</b>. Do the simple things first (indexes, modeling, caching, bigger instance).
<b>Shard key</b> decision is critical and hard to change (reshardCollection exists but is heavy).
<b>Good key</b> : high cardinality, even writes, appears in most queries. <b>Bad key</b> : monotonically increasing (_id, timestamp) as a range key causes a <b>hot shard</b>. Use <b>hashed</b> key or compound key (tenantId + _id).
<b>Targeted queries</b> include the shard key, <b>scatter-gather</b> queries hit all shards and are slow.
<b>Zones</b> for geo/data locality.

<b>6) Change streams</b>
Real-time stream of data changes (insert/update/delete) built on the oplog, requires a replica set. Use for <b>cache invalidation, search index sync, notifications, event publishing</b>. Store the <b>resume token</b> to continue after restart. Limited ordering and at-least-once, make consumers idempotent.

<b>7) Backup and restore</b>
<b>mongodump/mongorestore</b> (logical, small data), <b>filesystem/cloud snapshots + oplog</b> (large data), <b>Atlas continuous backup with point-in-time restore</b>. <b>Test restores regularly</b>. Replication is <b>not</b> a backup (accidental deletes replicate).

<b>8) Security</b>
Enable <b>authentication and RBAC</b> (least privilege users per application), <b>TLS</b>, <b>network restrictions/IP allow-list/VPC peering</b>, encryption at rest, auditing, <b>never expose port 27017 publicly</b> (a classic cause of data breaches), keep MongoDB patched, store the URI in secrets.

<b>9) Capacity and operations</b>
Monitor <b>connections, opcounters, replication lag, cache hit/evictions, page faults, disk, slow queries, locks/queued ops</b>. Size connection pools (maxPoolSize) across all app instances so total connections stay within limits.

<b>10) Atlas and managed services</b>
Atlas gives managed replica sets, backups, monitoring, autoscaling, search, vector search, serverless. Self-hosting needs you to handle upgrades, backups, monitoring, security.

<b>11) CAP view</b>
With replica sets and majority concerns MongoDB leans <b>CP</b> (consistency over availability during partitions, the minority side cannot accept writes).`,
          code1: `// --------------- Ex1 : Transaction with the native driver (withTransaction retries transient errors) ---------------
const session = client.startSession();
try {
  await session.withTransaction(async () => {
    const productRes = await products.updateOne(
      { _id: productId, stock: { $gte: qty } },
      { $inc: { stock: -qty } },
      { session }
    );
    if (productRes.modifiedCount === 0) throw new Error('OUT_OF_STOCK');   // aborts the transaction

    await orders.insertOne({ userId, items, totalAmount, status: 'CONFIRMED', createdAt: new Date() }, { session });
  }, {
    readConcern: { level: 'snapshot' },
    writeConcern: { w: 'majority' },
    maxCommitTimeMS: 5000,
  });
} finally {
  await session.endSession();
}

// --------------- Ex2 : Mongoose transaction ---------------
const mongoose = require('mongoose');

async function placeOrder(userId, items) {
  const session = await mongoose.startSession();
  try {
    let created;
    await session.withTransaction(async () => {
      for (const i of items) {
        const r = await Product.updateOne(
          { _id: i.productId, stock: { $gte: i.quantity } },
          { $inc: { stock: -i.quantity } },
          { session }
        );
        if (r.modifiedCount === 0) throw new AppError('Out of stock', 409, 'OUT_OF_STOCK');
      }
      [created] = await Order.create([{ userId, items, status: 'PENDING' }], { session });   // array form needed with session
    });
    return created;
  } finally {
    session.endSession();
  }
}

// --------------- Ex3 : Connection string (Atlas / replica set) ---------------
// mongodb+srv://appUser:secret@cluster0.abcde.mongodb.net/shop?retryWrites=true&w=majority&maxPoolSize=50
// self hosted replica set :
// mongodb://m1:27017,m2:27017,m3:27017/shop?replicaSet=rs0&retryWrites=true&w=majority

// --------------- Ex4 : Write and read concerns per operation ---------------
await Payment.create([{ orderId, amount }], { session });
const stale = await Order.find({}).read('secondaryPreferred').lean();      // reporting only
await collection.insertOne(doc, { writeConcern: { w: 'majority', j: true, wtimeout: 5000 } });

// --------------- Ex5 : Local single node replica set for development (needed for transactions/change streams) ---------------
// docker run -d --name mongo -p 27017:27017 mongo:7 --replSet rs0
// docker exec mongo mongosh --eval "rs.initiate()"

// --------------- Ex6 : Change stream (invalidate cache / publish events) ---------------
const changeStream = Product.watch([{ $match: { operationType: { $in: ['update', 'delete', 'replace'] } } }],
                                   { fullDocument: 'updateLookup' });
changeStream.on('change', async (change) => {
  await redis.del('product:' + change.documentKey._id);
  // save change._id (resume token) to resume after a restart : Product.watch([], { resumeAfter: token })
});
changeStream.on('error', (err) => console.error('change stream error', err));

// --------------- Ex7 : Shard key commands (admin only) ---------------
sh.enableSharding('shop')
db.orders.createIndex({ userId: 'hashed' })
sh.shardCollection('shop.orders', { userId: 'hashed' })        // even distribution, queries by userId are targeted
// compound alternative : { tenantId: 1, _id: 1 }

// --------------- Ex8 : Replica set status and lag ---------------
rs.status()
rs.printSecondaryReplicationInfo()

// --------------- Ex9 : Backup and restore ---------------
// mongodump --uri="$MONGO_URI" --archive=backup.gz --gzip
// mongorestore --uri="$MONGO_URI" --archive=backup.gz --gzip --drop

// --------------- Ex10 : Least privilege database user ---------------
db.createUser({
  user: 'shopApp',
  pwd: passwordPrompt(),
  roles: [{ role: 'readWrite', db: 'shop' }]       // not root, not admin
})`
        }
      ]
    },
    {
      id: 21,
      title: "Mongoose ODM: connection, schemas, models, validation, middleware and virtuals",
      note: [
        {
          interview: `<b>Mongoose</b> is the most popular <b>ODM (Object Data Modeling)</b> library for MongoDB in Node. It gives <b>schemas with types, validation, defaults, casting, middleware (hooks), virtuals, instance/static methods, population (joins), and query helpers</b>. Create <b>one connection per process</b>, define <b>indexes in schemas</b>, use <b>lean()</b> for read-only queries, <b>select</b> only needed fields, set <b>select: false</b> for sensitive fields, and use <b>timestamps</b>. Remember that <b>update queries skip document validators unless runValidators is set</b>.`,
          definition: `A <b>Schema</b> defines the shape and rules of documents. A <b>Model</b> is a compiled schema bound to a collection and offers CRUD methods. A <b>Document</b> is an instance of a Model with change tracking and methods like save(). <b>lean()</b> returns <b>plain JS objects</b> instead of full Mongoose documents (much faster and lighter).`,
          text1: `<b>1) Connection</b>
<b>mongoose.connect(uri, options)</b> once at startup. Configure <b>maxPoolSize, serverSelectionTimeoutMS, socketTimeoutMS</b>. Handle <b>connection events</b> and <b>fail fast</b> if the DB is unreachable. Close the connection on shutdown. Mongoose buffers commands until connected (bufferCommands), which can hide connection problems, consider disabling in production and failing clearly.

<b>2) Schema types and options</b>
Types : String, Number, Boolean, Date, <b>ObjectId (with ref)</b>, Array, <b>Decimal128</b>, Map, Mixed, Buffer, subdocuments, UUID.
Options : <b>required, default, enum, min/max, minlength/maxlength, match, unique (creates an index, not a validator), trim, lowercase, select: false, immutable, validate (custom)</b>.
Schema options : <b>timestamps: true</b> (createdAt, updatedAt), <b>versionKey</b> (__v), <b>strict</b> (ignore unknown fields), <b>toJSON/toObject transforms</b> (hide __v, rename _id to id, remove password).

<b>3) Validation</b>
Runs on <b>save() and create()</b>. For <b>updateOne/findOneAndUpdate</b> pass <b>runValidators: true</b> (and note that validators in update context have limitations, e.g. this refers to the query). Keep <b>request validation (Zod/Joi)</b> at the API layer and <b>schema validation as a safety net</b>.
<b>unique is not validation</b> : duplicates raise an <b>E11000</b> error that you must translate to 409.

<b>4) Middleware (hooks)</b>
<b>pre('save')</b> (hash password, set slug, only if isModified), <b>post('save')</b>, <b>pre('find')</b> (soft delete filter), <b>pre('deleteOne')</b>, <b>pre('aggregate')</b>. Arrow functions break <b>this</b> binding, use <b>function</b> in hooks. Hooks do <b>not</b> run for bulk operations such as insertMany (pre-save), updateMany, bulkWrite (unless using the right hook type and options).

<b>5) Virtuals, methods and statics</b>
<b>Virtuals</b> : computed fields not stored (fullName, itemCount). <b>Instance methods</b> : on a document (user.comparePassword). <b>Statics</b> : on the model (User.findByEmail). <b>Query helpers</b>.

<b>6) Subdocuments and arrays</b>
Nested schemas get their own <b>_id</b> by default (disable with _id: false for small value objects). Array subdocument updates : use <b>positional operators</b> or load, modify, save.

<b>7) populate()</b>
Replaces ObjectIds with documents by running <b>additional queries</b> (not a database join). Use <b>select</b>, <b>match</b>, <b>options (limit)</b>, and populate only when needed. For reporting or heavy joins use <b>aggregation $lookup</b>. Populating inside large lists can become N+1 like, so check the query count.

<b>8) Performance tips</b>
<b>lean()</b> for reads, <b>select()</b> projection, <b>indexes</b> declared with schema.index, <b>bulkWrite</b> for batch operations, <b>cursor()</b> for large result sets (streams documents), avoid loading huge arrays, <b>disable autoIndex in production</b>, <b>don't spread req.body into models</b> (mass assignment).

<b>9) Soft delete</b>
isDeleted + deletedAt and a pre('find') hook to filter by default. Remember unique indexes must include the flag (partial index).

<b>10) Plugins</b>
Reusable behaviours (timestamps, pagination with mongoose-paginate-v2, soft delete, audit logs, toJSON cleaning).

<b>11) TypeScript</b>
Define interfaces for documents and use <b>InferSchemaType</b> or Typegoose. Mongoose 8 has good built-in typing.

<b>12) Mongoose vs native driver vs Prisma</b>
<b>Mongoose</b> : schema and validation in app, richer features, some overhead. <b>Native driver</b> : fastest, less structure. <b>Prisma</b> supports MongoDB but fewer Mongo-specific features (replica set required). Choose Mongoose for typical MERN apps.`,
          code1: `// --------------- Ex1 : Connection with sensible options and events ---------------
// db.js
const mongoose = require('mongoose');

mongoose.set('strictQuery', true);
mongoose.set('sanitizeFilter', true);                 // blocks operator injection from user input
if (process.env.NODE_ENV === 'production') mongoose.set('autoIndex', false);

async function connectDb(uri) {
  mongoose.connection.on('error', (e) => console.error('Mongo error', e.message));
  mongoose.connection.on('disconnected', () => console.warn('Mongo disconnected'));

  await mongoose.connect(uri, {
    maxPoolSize: 20,
    minPoolSize: 2,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  });
  console.log('MongoDB connected');
}
module.exports = { connectDb };

// --------------- Ex2 : User schema with hooks, methods, hidden fields ---------------
const { Schema, model } = mongoose;
const bcrypt = require('bcrypt');

const userSchema = new Schema({
  name: { type: String, required: [true, 'Name is required'], trim: true, minlength: 2, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true,
           match: [/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/, 'Invalid email'] },
  passwordHash: { type: String, required: true, select: false },        // not returned by default
  role: { type: String, enum: ['USER', 'ADMIN'], default: 'USER', immutable: false },
  addresses: [{ _id: false, street: String, city: String, pincode: { type: String, match: /^[0-9]{6}$/ } }],
  isActive: { type: Boolean, default: true },
}, {
  timestamps: true,
  toJSON: {
    virtuals: true,
    transform: (doc, ret) => { ret.id = ret._id; delete ret._id; delete ret.__v; delete ret.passwordHash; return ret; },
  },
});

userSchema.virtual('displayName').get(function () { return this.name.toUpperCase(); });

userSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.passwordHash);
};

userSchema.statics.findByEmail = function (email) {
  return this.findOne({ email: email.toLowerCase() });
};

module.exports = model('User', userSchema);

// --------------- Ex3 : Product schema with Decimal128, indexes and validation ---------------
const productSchema = new Schema({
  sku: { type: String, required: true, unique: true, uppercase: true, trim: true },
  name: { type: String, required: true, trim: true, maxlength: 150 },
  price: { type: Schema.Types.Decimal128, required: true, min: 0 },
  stock: { type: Number, required: true, min: [0, 'Stock cannot be negative'], default: 0 },
  category: { type: String, enum: ['ELECTRONICS', 'FASHION', 'GROCERY', 'BOOKS'], required: true },
  tags: [String],
  active: { type: Boolean, default: true },
  rating: { avg: { type: Number, default: 0 }, count: { type: Number, default: 0 } },
}, { timestamps: true });

productSchema.index({ category: 1, active: 1, price: 1 });
productSchema.index({ name: 'text', tags: 'text' });

// --------------- Ex4 : Order schema (embedded items with snapshots, ref to user) ---------------
const orderItemSchema = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  name: String,
  unitPrice: { type: Number, required: true, min: 0 },
  quantity: { type: Number, required: true, min: 1, max: 10 },
}, { _id: false });

const orderSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  items: { type: [orderItemSchema], validate: [(v) => v.length > 0 && v.length <= 50, 'Order must have 1 to 50 items'] },
  status: { type: String, enum: ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'], default: 'PENDING' },
  totalAmount: { type: Number, required: true, min: 0 },
  idempotencyKey: { type: String },
}, { timestamps: true });

orderSchema.index({ userId: 1, createdAt: -1 });
orderSchema.index({ userId: 1, idempotencyKey: 1 }, { unique: true, sparse: true });

// calculate total before validation
orderSchema.pre('validate', function (next) {
  this.totalAmount = this.items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  next();
});

// pre-save hook example : hash password only when modified
userSchema.pre('save', async function (next) {
  if (!this.isModified('passwordHash')) return next();
  this.passwordHash = await bcrypt.hash(this.passwordHash, 12);
  next();
});

// --------------- Ex5 : Queries with lean, select, populate, pagination ---------------
const orders = await Order.find({ userId, status: 'CONFIRMED' })
  .select('status totalAmount createdAt')
  .sort({ createdAt: -1 })
  .skip((page - 1) * size)
  .limit(size)
  .lean();                                                 // plain objects, much faster

const order = await Order.findOne({ _id: id, userId })
  .populate({ path: 'userId', select: 'name email' })       // second query, only needed fields
  .lean();

// --------------- Ex6 : Updates (use operators, run validators, return new doc) ---------------
const updated = await Product.findByIdAndUpdate(
  id,
  { $set: { price: 18999 }, $inc: { stock: -1 } },
  { new: true, runValidators: true }                        // without runValidators, schema rules are skipped
);

// --------------- Ex7 : bulkWrite for batch operations ---------------
await Product.bulkWrite(rows.map((r) => ({
  updateOne: { filter: { sku: r.sku }, update: { $set: { price: r.price }, $setOnInsert: { name: r.name } }, upsert: true },
})), { ordered: false });                                   // unordered continues after an error

// --------------- Ex8 : Cursor for huge collections (low memory) ---------------
for await (const p of Product.find({ active: true }).lean().cursor()) {
  await reindex(p);
}

// --------------- Ex9 : Soft delete hook ---------------
const baseSchema = new Schema({ deletedAt: { type: Date, default: null } });
orderSchema.pre(/^find/, function (next) {
  if (!this.getOptions().withDeleted) this.where({ deletedAt: null });
  next();
});

// --------------- Ex10 : Translating duplicate key error ---------------
try { await User.create(data); }
catch (e) {
  if (e.code === 11000) throw new AppError('Email already registered', 409, 'EMAIL_EXISTS');
  throw e;
}`
        }
      ]
    },
    {
      id: 22,
      title: "repository pattern with Mongoose, pagination, search and concurrency-safe operations",
      note: [
        {
          interview: `A <b>repository layer</b> wraps Mongoose queries so services stay independent of the database and are easy to test. Real APIs need <b>safe pagination (page/size with total, or cursor based)</b>, <b>whitelisted filters and sorting</b>, <b>text or regex search with escaping</b>, <b>atomic updates for counters and stock</b>, <b>optimistic concurrency</b> (versionKey or a custom version field), <b>idempotent create using a unique index</b>, and <b>soft delete</b>. Use <b>$inc with a condition</b> instead of read-modify-write.`,
          definition: `<b>Optimistic concurrency</b> in Mongoose : a document has <b>__v</b>, and with <b>optimisticConcurrency: true</b> on the schema, save() fails with VersionError if another writer changed the document. <b>Atomic update</b> : one update with a condition (stock >= qty) so no two requests can both succeed for the last item.`,
          text1: `<b>1) Why a repository</b>
Keeps queries in one place, hides Mongoose details, lets you <b>mock the repository in service tests</b>, and centralizes projections, indexes assumptions and soft-delete rules.

<b>2) Pagination types</b>
<b>Offset (page, size)</b> : easy, supports jumping to page N, but slow on deep pages and unstable when data changes. Always run <b>countDocuments</b> with the same filter (use Promise.all).
<b>Cursor (keyset)</b> : "after this createdAt/_id", fast and stable, ideal for infinite scroll and feeds. Needs a matching index and a deterministic sort (add _id as tie-breaker).

<b>3) Filtering and sorting safely</b>
Build the filter from a <b>whitelist</b> of allowed fields, convert types (Number, Date), never pass req.query straight in. Whitelist sort fields. Cap page size.

<b>4) Searching</b>
<b>Text index</b> ($text) for simple word search with score sorting. <b>Prefix regex</b> with an index for autocomplete. <b>Atlas Search</b> or Elasticsearch for typo tolerance, facets, highlighting. Always <b>escape</b> user supplied regex.

<b>5) Concurrency-safe patterns</b>
<b>Stock decrement</b> : updateOne with { stock: { $gte: qty } } and $inc.
<b>Order status change</b> : findOneAndUpdate({ _id, status: 'PENDING' }, { status: 'CONFIRMED' }), if null then someone already changed it (state machine safe).
<b>Idempotent create</b> : unique index on (userId, idempotencyKey), catch E11000 and return the existing record.
<b>Counters</b> : $inc on a counter document or use Redis INCR.
<b>Avoid</b> : find then modify then save for hot fields (lost updates).

<b>6) Transactions only when needed</b>
Multi-document consistency inside a single service. Otherwise design so one document holds the atomic unit.

<b>7) Bulk and batch</b>
insertMany with ordered: false for imports, bulkWrite for mixed operations, process in batches of 500 to 1000, report failures per row.

<b>8) Data returned to the API</b>
Map to DTOs (id instead of _id, no internal fields). Use lean and a mapper function so Mongoose documents never leak to controllers.

<b>9) Error mapping</b>
Repository throws Mongo errors, the central error handler (earlier note) maps CastError, ValidationError, E11000, VersionError (409) to HTTP responses.

<b>10) Soft delete and archiving</b>
Soft delete for records needing audit. For big historical data, archive old documents to cheaper storage (another collection, S3, Atlas Online Archive).

<b>11) Multi-tenancy</b>
Add <b>tenantId</b> to every document and compound indexes starting with tenantId, enforce it in the repository (never trust the client), or use separate databases for strict isolation.`,
          code1: `// --------------- Ex1 : Repository for orders ---------------
// modules/order/order.repository.js
const Order = require('./order.model');
const mongoose = require('mongoose');

const toDto = (o) => o && ({
  id: o._id.toString(), userId: o.userId.toString(), status: o.status,
  items: o.items, totalAmount: o.totalAmount, createdAt: o.createdAt,
});

exports.create = async (data) => {
  try {
    const doc = await Order.create(data);
    return toDto(doc.toObject());
  } catch (e) {
    if (e.code === 11000 && e.keyPattern?.idempotencyKey) {          // duplicate click, return the existing order
      const existing = await Order.findOne({ userId: data.userId, idempotencyKey: data.idempotencyKey }).lean();
      return toDto(existing);
    }
    throw e;
  }
};

exports.findByIdForUser = async (id, userId) =>
  toDto(await Order.findOne({ _id: id, userId }).lean());

// --------------- Ex2 : Offset pagination with count (whitelisted filters and sort) ---------------
exports.listForUser = async (userId, { page, size, status, sortField = 'createdAt', sortDir = -1 }) => {
  const filter = { userId: new mongoose.Types.ObjectId(userId) };
  if (['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'].includes(status)) filter.status = status;

  const [items, total] = await Promise.all([
    Order.find(filter).select('status totalAmount createdAt')
      .sort({ [sortField]: sortDir, _id: sortDir })
      .skip((page - 1) * size).limit(size).lean(),
    Order.countDocuments(filter),
  ]);
  return { items: items.map(toDto), total };
};

// --------------- Ex3 : Cursor (keyset) pagination ---------------
exports.listCursor = async (userId, { limit = 20, cursor }) => {
  const filter = { userId };
  if (cursor) {
    const [createdAt, id] = Buffer.from(cursor, 'base64').toString().split('|');
    filter.$or = [
      { createdAt: { $lt: new Date(createdAt) } },
      { createdAt: new Date(createdAt), _id: { $lt: new mongoose.Types.ObjectId(id) } },
    ];
  }
  const rows = await Order.find(filter).sort({ createdAt: -1, _id: -1 }).limit(limit + 1).lean();   // +1 to detect next page
  const hasMore = rows.length > limit;
  const page = hasMore ? rows.slice(0, limit) : rows;
  const last = page[page.length - 1];
  const nextCursor = hasMore ? Buffer.from(last.createdAt.toISOString() + '|' + last._id).toString('base64') : null;
  return { items: page.map(toDto), nextCursor };
};

// --------------- Ex4 : Atomic stock reservation (no lost update) ---------------
exports.reserveStock = async (productId, qty) => {
  const res = await Product.updateOne(
    { _id: productId, active: true, stock: { $gte: qty } },
    { $inc: { stock: -qty } }
  );
  if (res.modifiedCount === 0) throw new AppError('Insufficient stock', 409, 'OUT_OF_STOCK');
};

exports.releaseStock = (productId, qty) => Product.updateOne({ _id: productId }, { $inc: { stock: qty } });

// --------------- Ex5 : Safe state transition (compare and set) ---------------
exports.confirmIfPending = async (orderId) => {
  const order = await Order.findOneAndUpdate(
    { _id: orderId, status: 'PENDING' },                 // only moves from PENDING
    { $set: { status: 'CONFIRMED' } },
    { new: true }
  ).lean();
  if (!order) throw new AppError('Order is not pending', 409, 'INVALID_STATE');
  return toDto(order);
};

// --------------- Ex6 : Optimistic concurrency with Mongoose ---------------
const settingsSchema = new Schema({ theme: String, limits: Object }, { optimisticConcurrency: true });
// two parallel save() calls on the same loaded version : the second gets VersionError -> return 409 or retry

// --------------- Ex7 : Search with text index and score, and escaped regex autocomplete ---------------
exports.search = (q, limit = 10) =>
  Product.find({ $text: { $search: q }, active: true }, { score: { $meta: 'textScore' } })
    .sort({ score: { $meta: 'textScore' } }).limit(limit).lean();

exports.autocomplete = (prefix) => {
  const safe = prefix.replace(/[.*+?^$()|[\\]\\\\{}]/g, '\\\\$&');
  return Product.find({ name: new RegExp('^' + safe, 'i'), active: true }).select('name').limit(8).lean();
};

// --------------- Ex8 : Bulk import in batches with partial failure report ---------------
exports.importProducts = async (rows) => {
  const errors = [];
  for (let i = 0; i < rows.length; i += 500) {
    const batch = rows.slice(i, i + 500);
    try {
      await Product.insertMany(batch, { ordered: false });
    } catch (e) {
      (e.writeErrors || []).forEach((we) => errors.push({ row: i + we.index, reason: we.errmsg }));
    }
  }
  return { total: rows.length, failed: errors.length, errors };
};

// --------------- Ex9 : Tenant aware query (enforced in the repository, never from the client) ---------------
exports.findProducts = (tenantId, filter) => Product.find({ ...filter, tenantId }).lean();
// index : { tenantId: 1, category: 1, price: 1 }`
        }
      ]
    },
    {
      id: 23,
      title: "complete MERN architecture: how React, Express, Node and MongoDB work together",
      note: [
        {
          interview: `<b>MERN</b> = <b>MongoDB</b> (database) + <b>Express</b> (web framework) + <b>React</b> (UI) + <b>Node.js</b> (runtime). The React SPA calls a <b>REST/JSON API</b> built with Express, which uses <b>Mongoose</b> to talk to MongoDB. Auth uses <b>JWT access token + httpOnly refresh cookie</b>. In production serve React as <b>static files from a CDN / Nginx</b>, run the API <b>stateless behind a load balancer</b>, keep config in <b>env variables</b>, store files in <b>S3</b>, use <b>Redis</b> for cache/queues/rate-limit, and add <b>logging, metrics, CI/CD and Docker</b>.`,
          definition: `A <b>SPA (Single Page Application)</b> loads once and fetches JSON from the API. <b>CORS</b> is required when the React origin (app.shop.com) differs from the API origin (api.shop.com). A <b>reverse proxy</b> (Nginx) terminates TLS, serves static assets, and forwards /api to Node, which can also remove CORS problems by using the same origin.`,
          text1: `<b>1) Request flow</b>
Browser (React) -> <b>CDN/Nginx</b> (static files) ...
React action (fetch/axios) -> <b>HTTPS</b> -> <b>Nginx/Load balancer</b> -> <b>Express (several instances)</b> -> <b>Mongoose</b> -> <b>MongoDB replica set</b>
Side systems : <b>Redis</b> (cache, queue, rate limit), <b>S3</b> (files), <b>Email/SMS provider</b>, <b>payment gateway</b>, <b>Socket.IO</b> (real time).

<b>2) Mapping to our e-commerce domain</b>
React pages : Login, Product list, Cart, Checkout, My Orders, Admin.
API modules : auth, users, products, cart, orders, payments, admin.
MongoDB collections : users, refreshtokens, products, carts, orders, payments, reviews.

<b>3) Development setup</b>
Monorepo or two repos : <b>/client (Vite + React)</b>, <b>/server (Express)</b>. In dev use the <b>Vite proxy</b> (/api -> http://localhost:3000) to avoid CORS. Use <b>.env files</b> per app. <b>docker-compose</b> for mongo (replica set), redis. ESLint/Prettier, Husky hooks.

<b>4) API contract with React</b>
Consistent JSON shapes and error codes. Pagination meta. <b>OpenAPI</b> spec, optionally generate a typed client. Use <b>axios interceptors</b> for token refresh. React Query / RTK Query for caching and loading state. Do not duplicate business rules in React that must be enforced on the server (the server is the authority).

<b>5) Deployment options</b>
<b>Option A (simple)</b> : one VM, Nginx serving React build + proxy to PM2 managed Node, MongoDB Atlas.
<b>Option B (containers)</b> : Docker images for API, Kubernetes/ECS, React on S3 + CloudFront, MongoDB Atlas, managed Redis.
<b>Option C (PaaS)</b> : Render/Railway/Heroku for API, Vercel/Netlify for React, Atlas for DB.
Use <b>CI/CD</b> (GitHub Actions) : lint -> test -> build -> push image -> deploy -> smoke test.

<b>6) Environments and config</b>
dev, staging, production with separate databases and secrets. Never point dev at production data. <b>Feature flags</b> for gradual releases.

<b>7) Performance end to end</b>
React : code splitting, lazy routes, memoization, image optimization. Network : gzip/brotli, HTTP/2, CDN, caching headers (ETag, Cache-Control). API : pagination, projections, indexes, Redis cache. DB : indexes, connection pool, replica reads for reports.

<b>8) Security end to end</b>
HTTPS everywhere, helmet, CORS allow-list, input validation, hashed passwords, short-lived JWTs, rate limits, no secrets in React (anything in the bundle is public), dependency audits on both client and server, least privilege DB user, backups.

<b>9) Observability end to end</b>
Request id generated at Nginx or API and returned to React (show it in error screens). Structured logs, metrics, tracing (OpenTelemetry), error tracking with <b>Sentry</b> on both React and Node, uptime monitoring.

<b>10) Scaling story (interview answer)</b>
Start with one API instance + Atlas. Add <b>horizontal scaling</b> (stateless API), <b>Redis caching</b>, <b>CDN</b>, <b>read replicas / secondary reads for reports</b>, <b>queues</b> for slow jobs, then <b>split into services</b> only if team/domain boundaries require it, and <b>shard MongoDB</b> as a late step.

<b>11) MERN vs your Spring Boot stack</b>
Same architecture ideas, different tools : Spring MVC = Express, Spring Data JPA = Mongoose, Spring Security JWT = jsonwebtoken + middleware, @ControllerAdvice = error middleware, Bean Validation = Zod/Joi, Kafka consumer = BullMQ/Kafka client, Eureka/Gateway = Kubernetes + Nginx/API gateway. Many companies use <b>Node as a BFF</b> in front of Java microservices.`,
          code1: `// --------------- Ex1 : Folder layout ---------------
// shop/
//   client/                 (React + Vite)
//   server/
//     src/
//       config/ env.js db.js redis.js
//       modules/ auth user product cart order payment
//       middlewares/ authenticate.js validate.js errorHandler.js rateLimit.js
//       utils/ AppError.js asyncHandler.js logger.js
//       jobs/ email.worker.js
//       app.js server.js
//     tests/
//     Dockerfile
//   docker-compose.yml
//   .github/workflows/ci.yml

// --------------- Ex2 : Express app assembly (final order of middleware) ---------------
// app.js
const express = require('express');
const app = express();

app.set('trust proxy', 1);
app.use(requestId);
app.use(pinoHttp({ logger }));
app.use(helmet());
app.use(cors(corsOptions));
app.use(compression());
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());
app.use(mongoSanitize());
app.use('/api', apiLimiter);

app.get('/health/live', (req, res) => res.json({ status: 'UP' }));
app.use('/api/v1/auth', require('./modules/auth/auth.routes'));
app.use('/api/v1/products', require('./modules/product/product.routes'));
app.use('/api/v1/cart', authenticate, require('./modules/cart/cart.routes'));
app.use('/api/v1/orders', authenticate, require('./modules/order/order.routes'));
app.use('/api/v1/payments', require('./modules/payment/payment.routes'));

app.use(notFound);
app.use(errorHandler);                                   // always last
module.exports = app;

// --------------- Ex3 : server.js (start order : config -> db -> redis -> listen -> graceful shutdown) ---------------
const { env } = require('./config/env');                 // validated env, fails fast
const app = require('./app');
const { connectDb } = require('./config/db');

async function main() {
  await connectDb(env.MONGO_URI);
  const server = app.listen(env.PORT, () => logger.info('API listening on ' + env.PORT));

  const shutdown = (signal) => {
    logger.info(signal + ' received');
    server.close(async () => { await mongoose.connection.close(); await redis.quit(); process.exit(0); });
    setTimeout(() => process.exit(1), 10000).unref();
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}
main().catch((e) => { console.error('Startup failed', e); process.exit(1); });

// --------------- Ex4 : Vite dev proxy (no CORS in development) ---------------
// vite.config.js
// export default { server: { proxy: { '/api': { target: 'http://localhost:3000', changeOrigin: true } } } };

// --------------- Ex5 : docker-compose for development ---------------
// services:
//   mongo:
//     image: mongo:7
//     command: ["--replSet", "rs0", "--bind_ip_all"]
//     ports: ["27017:27017"]
//     healthcheck:
//       test: ["CMD", "mongosh", "--quiet", "--eval", "try { rs.status().ok } catch (e) { rs.initiate().ok }"]
//       interval: 10s
//   redis:
//     image: redis:7
//     ports: ["6379:6379"]
//   api:
//     build: ./server
//     env_file: ./server/.env
//     environment:
//       MONGO_URI: mongodb://mongo:27017/shop?replicaSet=rs0
//       REDIS_URL: redis://redis:6379
//     depends_on: [mongo, redis]
//     ports: ["3000:3000"]

// --------------- Ex6 : Nginx (static React + API proxy + WebSocket) ---------------
// server {
//   listen 443 ssl http2;
//   server_name shop.com;
//   root /var/www/shop/client/dist;
//   location / { try_files $uri /index.html; }                 # SPA fallback for React Router
//   location /assets/ { expires 1y; add_header Cache-Control "public, immutable"; }
//   location /api/ {
//     proxy_pass http://api_upstream;
//     proxy_set_header Host $host;
//     proxy_set_header X-Real-IP $remote_addr;
//     proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
//     proxy_set_header X-Forwarded-Proto $scheme;
//   }
//   location /socket.io/ { proxy_pass http://api_upstream; proxy_http_version 1.1;
//                          proxy_set_header Upgrade $http_upgrade; proxy_set_header Connection "upgrade"; }
// }

// --------------- Ex7 : GitHub Actions CI ---------------
// name: ci
// on: [push, pull_request]
// jobs:
//   test:
//     runs-on: ubuntu-latest
//     services:
//       redis: { image: redis:7, ports: ["6379:6379"] }
//     steps:
//       - uses: actions/checkout@v4
//       - uses: actions/setup-node@v4
//         with: { node-version: 20, cache: npm, cache-dependency-path: server/package-lock.json }
//       - run: npm ci
//         working-directory: server
//       - run: npm run lint && npm test
//         working-directory: server
//       - run: npm audit --omit=dev --audit-level=high
//         working-directory: server

// --------------- Ex8 : Node as BFF in front of Spring Boot microservices (your two stacks together) ---------------
app.get('/api/v1/home', authenticate, asyncHandler(async (req, res) => {
  const headers = { Authorization: req.get('Authorization') };
  const [orders, cart] = await Promise.all([
    fetch(process.env.ORDER_SERVICE_URL + '/api/orders?size=3', { headers, signal: AbortSignal.timeout(3000) }).then((r) => r.json()),
    fetch(process.env.CART_SERVICE_URL + '/api/cart', { headers, signal: AbortSignal.timeout(3000) }).then((r) => r.json()),
  ]);
  res.json({ recentOrders: orders.content, cart });          // one call for the React home page
}));`
        }
      ]
    },
    {
      id: 24,
      title: "Node.js, Express and MongoDB senior interview questions with short answers",
      note: [
        {
          interview: `Senior interviews focus on <b>how things work internally</b> (event loop, streams, indexes), <b>trade-offs</b> (embed vs reference, sync vs async, cluster vs containers), <b>production concerns</b> (security, scaling, observability, failure handling), and <b>real incident stories</b>. Prepare crisp answers with an <b>example from your own project</b> for each area.`,
          definition: `Use the structure <b>Definition -> How it works -> Trade-off -> Real example</b> when answering. Mention <b>failure modes</b> and <b>how you would monitor</b> the solution, that is what separates senior answers from junior ones.`,
          text1: `<b>Node.js</b>
<b>Why is Node fast for I/O?</b> Non-blocking I/O with libuv, one event loop thread handles many connections, work waits in the OS.
<b>Is Node single-threaded?</b> JavaScript executes on one thread, but libuv has a thread pool and you can use worker threads, cluster and child processes.
<b>Explain the event loop order.</b> sync code, nextTick queue, promise microtasks, then phases : timers, poll (I/O), check (setImmediate), close.
<b>nextTick vs setImmediate vs setTimeout(0)?</b> nextTick runs before the loop continues (before promises), setImmediate in the check phase after poll, setTimeout(0) in the timers phase (at least 1 ms).
<b>How do you handle CPU-intensive work?</b> Worker threads with a pool, a job queue with separate workers, or a different service. Never on the request path.
<b>How do you scale a Node app?</b> Stateless design, multiple processes/containers behind a load balancer, Redis for shared state, queues for slow jobs, CDN and caching.
<b>What are streams and backpressure?</b> Processing data in chunks, backpressure slows the producer when the consumer is slower. Use pipeline.
<b>How do you find a memory leak?</b> Watch heapUsed trend, take heap snapshots over time with DevTools, compare retained objects (listeners, caches, closures).
<b>CommonJS vs ESM?</b> require is sync and dynamic with cached exports copies, import is static and async with live bindings and top-level await.
<b>How do you handle uncaught exceptions?</b> Log and exit, let the orchestrator restart. State is unreliable after an uncaught exception. Handle operational errors locally.
<b>What happens when you do JSON.parse on a 100 MB string?</b> It blocks the event loop. Use streaming parsers or limit input size.
<b>process.nextTick starvation?</b> Recursive nextTick prevents I/O from ever running.
<b>EventEmitter pitfalls?</b> Listener leaks, missing error listener crashes the process, listeners are synchronous.
<b>How to gracefully shutdown?</b> Handle SIGTERM, stop accepting connections, finish in-flight requests, close DB and queues, exit with a timeout.

<b>Express</b>
<b>What is middleware?</b> Function (req, res, next) in a pipeline, can modify req/res, end the response or call next. Order matters.
<b>How do you handle errors?</b> Custom AppError, async wrapper (or Express 5), one error middleware at the end, map known library errors, never leak stack traces.
<b>How do you secure an Express app?</b> helmet, CORS allow-list, rate limit, validation, sanitization, hashed passwords, JWT with short expiry, HTTPS, dependency audit, least privilege.
<b>JWT vs sessions?</b> JWT is stateless and scales easily but is hard to revoke, sessions are server-side and easy to revoke but need a shared store.
<b>Where to store tokens in React?</b> Access token in memory, refresh token in httpOnly secure sameSite cookie, with CSRF considerations.
<b>How to prevent duplicate orders on double click?</b> Idempotency-Key header + unique index, disable button in UI.
<b>How do you structure a large Express app?</b> Feature modules with route, controller, service, repository and validation, shared middleware and utils, dependency injection by factories.
<b>How do you do file uploads?</b> multer with limits and type checks, or pre-signed S3 URLs so Node never handles large files.
<b>How do you version APIs?</b> URL version (/v1) or header, keep backward compatibility, deprecate gradually.
<b>How do you test?</b> Unit tests on services with mocks, Supertest integration tests with in-memory/containers Mongo, a few E2E tests.
<b>How to prevent NoSQL injection?</b> Validate types, sanitize operators, sanitizeFilter, never pass req.body to queries.
<b>CORS explained?</b> Browser enforcement of cross-origin rules using headers and preflight, not a server security feature.

<b>MongoDB and Mongoose</b>
<b>When embed and when reference?</b> Embed for owned, bounded, read-together data. Reference for shared, large, unbounded or independently changing data.
<b>What is a compound index and the ESR rule?</b> Multi-field index, order Equality, Sort, Range. Prefix rule applies.
<b>How do you debug a slow query?</b> explain executionStats, check COLLSCAN, docs examined vs returned, in-memory sort, add or fix the index, use projection and pagination.
<b>Transactions in MongoDB?</b> Supported on replica sets, use withTransaction, keep short, prefer modeling for single-document atomicity.
<b>How to avoid overselling stock?</b> Atomic conditional update with $inc and stock >= qty, check modifiedCount.
<b>Replica set vs sharding?</b> Replica set = availability and read scaling, sharding = horizontal data and write scaling with a shard key.
<b>Good shard key?</b> High cardinality, even distribution, present in common queries, avoids monotonic increase hotspots.
<b>Write concern majority?</b> Write is acknowledged after most nodes have it, safe from rollback after failover.
<b>skip() problem?</b> Walks all skipped entries, use keyset pagination.
<b>populate vs $lookup?</b> populate = extra queries in Mongoose (app side join), $lookup = database side join in aggregation, costly at scale.
<b>lean()?</b> Returns plain objects, faster and lighter, no Mongoose features.
<b>Why unique is not validation?</b> It is an index, duplicates cause E11000 at write time, handle and return 409.
<b>Mongoose update validators?</b> Not run by default on update queries, set runValidators true.
<b>How do you migrate schemas?</b> schemaVersion field, backward compatible code, migration scripts (migrate-mongo), lazy upgrades, deploy code that reads both shapes first.
<b>MongoDB vs SQL?</b> Document model and flexible schema vs relational model with joins and strong transactions, choose by access patterns and consistency needs.
<b>Change streams?</b> Real-time change feed from oplog (replica set required) for cache invalidation and event publishing.
<b>How to store money?</b> Decimal128 or integer minor units, never double.

<b>System design style questions</b>
<b>Design a rate limiter</b> : Redis counters or token bucket with Lua script, per user/IP, return 429 with Retry-After.
<b>Design notifications</b> : API writes event, queue, workers send email/SMS/push with retries and DLQ, Socket.IO for in-app.
<b>Design a URL shortener</b> : unique id generation (counter/base62), Redis cache for hot links, MongoDB with unique index, TTL for expiry, analytics through async events.
<b>Design a chat</b> : Socket.IO + Redis adapter, messages in MongoDB (bucket per conversation), unread counters in Redis, presence via heartbeat.
<b>How to handle 10x traffic spike?</b> Autoscale stateless API, cache, queue writes, rate limit, CDN, degrade non-critical features, load test beforehand.
<b>What was the hardest production issue you fixed?</b> Prepare one story : symptom, how you diagnosed (metrics, logs, profiling), root cause, fix, prevention.`,
          code1: `// --------------- Ex1 : Quick puzzle answers to remember ---------------
// 1) What prints first ?
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
process.nextTick(() => console.log('tick'));
Promise.resolve().then(() => console.log('promise'));
// tick, promise, then timeout/immediate (order of these two can vary in the main module)

// 2) Why does this return before the work finishes ?
[1, 2, 3].forEach(async (n) => { await save(n); });
console.log('done');   // prints immediately, forEach does not await

// 3) Closure and var in loops
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);   // 3 3 3
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j), 0);   // 0 1 2

// --------------- Ex2 : Implement a simple rate limiter middleware (in memory, for explanation) ---------------
function simpleRateLimit({ windowMs, max }) {
  const hits = new Map();                                  // use Redis in real multi-instance systems
  setInterval(() => hits.clear(), windowMs).unref();
  return (req, res, next) => {
    const count = (hits.get(req.ip) || 0) + 1;
    hits.set(req.ip, count);
    if (count > max) {
      res.set('Retry-After', String(Math.ceil(windowMs / 1000)));
      return res.status(429).json({ code: 'RATE_LIMIT', message: 'Too many requests' });
    }
    next();
  };
}

// --------------- Ex3 : Debounce, throttle and memoize (common coding rounds) ---------------
const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
const throttle = (fn, ms) => { let last = 0; return (...a) => { const now = Date.now(); if (now - last >= ms) { last = now; fn(...a); } }; };
const memoize = (fn) => { const cache = new Map(); return (x) => cache.has(x) ? cache.get(x) : (cache.set(x, fn(x)), cache.get(x)); };

// --------------- Ex4 : Promise utilities interviewers ask to implement ---------------
Promise.myAll = (promises) => new Promise((resolve, reject) => {
  const results = [];
  let done = 0;
  const list = [...promises];
  if (list.length === 0) return resolve([]);
  list.forEach((p, i) => Promise.resolve(p).then((v) => {
    results[i] = v;
    if (++done === list.length) resolve(results);
  }, reject));
});

// --------------- Ex5 : Simple LRU cache using Map insertion order ---------------
class LRU {
  constructor(limit) { this.limit = limit; this.map = new Map(); }
  get(k) {
    if (!this.map.has(k)) return undefined;
    const v = this.map.get(k);
    this.map.delete(k); this.map.set(k, v);                // move to most recent
    return v;
  }
  set(k, v) {
    if (this.map.has(k)) this.map.delete(k);
    this.map.set(k, v);
    if (this.map.size > this.limit) this.map.delete(this.map.keys().next().value);   // evict oldest
  }
}

// --------------- Ex6 : Idempotent order creation (the answer in code) ---------------
// unique index : { userId: 1, idempotencyKey: 1 }
async function createOrderOnce(userId, key, payload) {
  try {
    return await Order.create({ userId, idempotencyKey: key, ...payload });
  } catch (e) {
    if (e.code === 11000) return Order.findOne({ userId, idempotencyKey: key });
    throw e;
  }
}

// --------------- Ex7 : Incident checklist to explain in interviews ---------------
// 1. Check dashboards : error rate, latency p99, CPU, memory, event loop lag, DB connections, queue depth
// 2. Find the recent change (deploy, config, traffic spike)
// 3. Use traces and logs by requestId to locate the slow or failing hop
// 4. Mitigate first (rollback, scale out, disable feature flag, increase timeouts carefully)
// 5. Fix root cause, add test and alert, write a short postmortem`
        }
      ]
    },


  ]
}

export default mernData;