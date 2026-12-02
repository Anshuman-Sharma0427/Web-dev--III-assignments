
const EventEmitter = require("events");

const event = new EventEmitter();

let apiCount = 0;

// Listen for API activity
event.on("apicount", () => {
    apiCount++;

    console.log("Total API calls:", apiCount);
});

module.exports = event;
