
const parcelEvents = require("../events/parcelEvents");

parcelEvents.on("parcel-booked", async (data) => {
  try {
    console.log(
      `[NOTIFY] start ${new Date().toISOString()} Tracking: ${data.trackingId}`
    );

    // Simulate SMS notification delay of 2 seconds
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log(
      `[NOTIFY] done ${new Date().toISOString()} Email: ${data.email}`
    );

  } catch (error) {
    console.error("[NOTIFY] Error:", error.message);
  }
});
