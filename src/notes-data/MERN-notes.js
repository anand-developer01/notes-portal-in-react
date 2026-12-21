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
  ]
}

export default mernData;