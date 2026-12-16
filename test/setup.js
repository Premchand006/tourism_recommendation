// Root hooks: one in-memory MongoDB for the whole run.
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

let mongoServer;

exports.mochaHooks = {
  async beforeAll() {
    this.timeout(180000);
    global.expect = (await import("chai")).expect;
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  },
  async afterAll() {
    await mongoose.disconnect();
    if (mongoServer) await mongoServer.stop();
  },
};
