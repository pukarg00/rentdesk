const nodeVersion = process.version;

const kathmanduTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kathmandu",
    dateStyle: "full",
    timeStyle: "medium"
}).format(new Date());

console.log("--------------------------------");
console.log("       Welcome to RentDesk");
console.log("--------------------------------");

console.log(`Node.js Version: ${nodeVersion}`);
console.log(`Kathmandu Time: ${kathmanduTime}`);

console.log("--------------------------------");
console.log("RentDesk server is running!");
console.log("--------------------------------");