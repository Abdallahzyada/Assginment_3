import fs from "node:fs";
import zlip from "node:zlib";
import http from "node:http";
import { error } from "node:console";
import { json } from "node:stream/consumers";
const port = 3000;

// Part A
// 1
// const readableStream = fs.createReadStream("textFile.txt")
// readableStream.on('data', (chunk)=>{
//     console.log(chunk);
// })

// 2
// const readableStream = fs.createReadStream('./source.txt');
// const writebleStream = fs.createWriteStream('./dest.txt')
// readableStream.pipe(writebleStream);

// 3
// const readableStream = fs.createReadStream('./source.txt');
// const writebleStream = fs.createWriteStream('./source.txt.gz');
// const gzib = zlip.createGzip();
// readableStream.pipe(gzib).pipe(writebleStream);


// Part B
// 1
// const userFile = "./users.json";
// const server = http.createServer((req, res)=>{
//     if (req.method === "POST"  && req.url === "/user") {
//         let body = '';
//         req.on('data', chunk => body += chunk);
//         req.on('end',  ()=>{
//             try {
//                 const {name, age, email} = JSON.parse(body);
//                 const users = JSON.parse(fs.readFileSync(userFile, 'utf-8'));
//                 const emailExists = users.some((u) => u.email === email)
//                 if (emailExists) {
//                     res.writeHead(409, {"Content-Type": "application/json"})
//                     return res.end(JSON.stringify({error: "Email Already Exists"}));
//                 }
//                 const newUser = {
//                     id: users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1,
//                     name,
//                     age,
//                     email
//                 };
//                 users.push(newUser);
//                 fs.writeFileSync(userFile, JSON.stringify(users, null, 2));

//                 res.writeHead(201, {"Content-Type": "application/json"});
//                 res.end(JSON.stringify({message: "User Created", user:newUser}));

//             } catch (error) {
//                 res.writeHead(500, {"Content-Type": "application/json"});
//                 res.end(JSON.stringify({error: error.message}));
//             };
//         });
//     } else if (req.method === "PATCH" && req.url.match(/^\/user\/\d+$/)) {

//         const id = parseInt(req.url.split('/')[2]);
//         let body = '';
//         req.on('data', (chunck)=> body += chunck);

//         req.on('end', () => {
//             try {

//                 const {name, age, email} = JSON.parse(body);
//                 const users = JSON.parse(fs.readFileSync(userFile, 'utf-8'));
//                 const userIndex = users.findIndex((u) => u.id === id);
//                 if (userIndex === -1) {
//                     res.writeHead(404, {'content-type': 'application/json'})
//                     return res.end(JSON.stringify({error: "User not found"}));
//                 }

//                 if (email) {
//                     const emailExists = users.some((u) => u.email === email);
//                     if (emailExists) {
//                         res.writeHead(409, {'content-type': 'application/json'})
//                         return res.end(JSON.stringify({error: `Email ${email} already exists`}))
//                     }
//                 }

//                 if (name) {
//                     users[userIndex].name = name
//                 }
//                 if (age) {
//                     users[userIndex].age = age
//                 }
//                 if (email) {
//                     users[userIndex].email = email
//                 }

//                 fs.writeFileSync(userFile, JSON.stringify(users, null, 2));
//                 res.writeHead(200, {'content-type': 'application/json'})
//                 res.end(JSON.stringify({message: "User updated"}))
//             } catch (error) {
//                 res.writeHead(500, {'content-type': 'application/json'})
//                 res.end(JSON.stringify({error: error.message}))
//             }

//         })
//     } else if (req.method === "DELETE" && req.url.match(/^\/user\/\d+$/)) {

//         const id = parseInt(req.url.split('/')[2]);
//         const users = JSON.parse(fs.readFileSync(userFile, 'utf-8'));
//         const userIndex = users.findIndex((u) => u.id === id);

//         if (userIndex === -1) {
//                     res.writeHead(404, {'content-type': 'application/json'})
//                     return res.end(JSON.stringify({error: "User not found"}));
//                 }
//         users.splice(userIndex, 1)[0];
        
//         fs.writeFileSync(userFile, JSON.stringify(users, null, 2));
//         res.writeHead(200, {"content-type" : 'application/json'});
//         res.end(JSON.stringify({message: "user deleted"}))

//     }else if (req.method === 'GET' && req.url.match(/^\/user\/\d+$/)) {

//         const id = parseInt(req.url.split('/')[2]);
//         const users = JSON.parse(fs.readFileSync(userFile, 'utf-8'));
//         const user = users.find((u) => u.id === id);

//         if (!user) {
//             res.writeHead(404, {'content-type': 'application/json'})
//             res.end(JSON.stringify({error: "User Not found"}))
//         }

//         res.writeHead(200, {'content-type': 'application/json'});
//         res.end(JSON.stringify({user}));
        
//     }else if (req.method === 'GET' && req.url === '/user') {

//         const users = JSON.parse(fs.readFileSync(userFile, 'utf-8'));
//         res.writeHead(200, {'content-type': 'application/json'});
//         res.end(JSON.stringify({users}));

//     }
// })
// server.listen(port, ()=>{
//     console.log(`welcome http://localhost/user:${port}`);
// })

// Part 3
// 1
/*
Event loop is a mechanism that allows asyncronous tasks to be handled efficintly without blocking
the execution of other operation, executes javascript synchronously first then processes asynchronous opertations,
delegates heavy task like I/O operation, timers and network requests to the libuv library,
ensures smooth execution of multiple operations by queuing and scheduling callback efficiently.
Event loop is essential because it allow non-blocking,
asynchronous operations to be handled efficiently, even though node.js operates on a single thread,
and it make Node.js suitable for scalable applications like web servers.

When an application runs, the event loop starts, processes the synchronous code first,
then moves to handles asynchronous tasks
1-Initialization:
    when node js starts it loads the script, executes synchronous code, and registers any asynchronous tasks

2- Execution of input script:
    the call stack executes synchronous code first.
    any asynchronous operations are delegated to libuv.

3- handles asynchronous operations with libuv:
    it maintains a thread pool to handle heavy tasks like file I/O and network requests without blocking the event loop

4- callback execution:
    once the thread pool completes its tasks, 
    it sends callbacks to the event queue,
    the event loop processes these callbacks,
    but only when the call stack is empty.

5- event loop phases:
    event loop goes through multiple phases,
    each designed to handle a different set of operations,
    it checks for events, handles asynchronous callbacks, and executes tasks in the correct order.
*/

// 2
/*
libuv :
     a C liberary fundamental to provides the underlying power for these functions
    to work asynchronous, non-blocking way, especially in environmnet like node js.
    it manages a thread pool and an event loop to handle tasks in the background
    without blocking javascript's main thread.

*/

// 3
/*
Callbacks:
    Callbacks are the traditional way of handling asynchronous operations in NodeJS.
    A callback function is passed as an argument to an asynchronous function and is executed once the operation completes.
    While effective, nesting callbacks can lead to callback hell, making the code difficult to read and maintain.
Promises:
    Promises provide a cleaner alternative to callbacks for managing asynchronous operations.
    A promise represents the eventual completion or failure of an asynchronous task and allows
    the chaining of then() and catch() methods to handle success and error conditions respectively.
    Promises help mitigate callback hell and improve code readability.
Async/Await:
    async/await syntax offers a more concise and synchronous-like way
    of handling asynchronous operations in Node.
    Async functions return promises implicitly, 
    allowing developers to write asynchronous code in a synchronous style.
    Async/await simplifies error handling and enhances code readability compared to traditional callback-based approaches.
*/

// 4
/*
Call Stack:
    The call stack is like a "to-do list" that JavaScript uses to keep track of function execution.
    It manages the order in which functions are called and ensures they run one at a time in a synchronous manner.

Event loop:
    The event loop is the unsung hero that coordinates the execution of JavaScript code.
    It ensures the call stack, callback queue, and microtask queue work seamlessly together.
Event Queue:
    The event queue (or callback queue) is a queue that holds messages or events that are waiting to be processed.
    It contains callbacks for asynchronous operations that have completed, such as I/O tasks or timers.
*/

// 5
/*
Thread pool: 
    Node.js uses a library called libuv to control the asynchronous I/O operations.
    Libuv also comes with a built-in thread pool, which Node.js uses to perform these operations effectively.
    By default, this thread pool contains four threads, but this value can be set.
    Whenever a task is started, it demands the use of the thread pool. Node.js sends it to one of the active threads that 
    are waiting to process it. After that, the task is processed outside the main event loop. After the task is finished,
    the return value is returned to the event loop, where executing the callback for the task is possible.
    The size can be changed with:
    "$env:UV_THREADPOOL_SIZE=8; node app.js"
*/

// 6
/*
code that blocks operations does not allow other code to run until they are finished.
To put it another way, a blocking action takes up the whole thread until it is completed.
If the operation, like file I/O operations or network requests, takes a long time to finish, this might cause serious delays.

However, code may still be executed while an operation is in progress due to non-blocking operations.
Asynchronous APIs in Node.js, which usually use callbacks, promises, or async/await, are used to do non-blocking activities.
*/