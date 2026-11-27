const fs = require("fs");
const path = require("path");

exports.getClansByCounty = (req, res) => {
  try {
    const county = req.query.county;

    if (!county) {
      return res.status(400).json({
        error: "County is required",
      });
    }

    const filePath = path.join(
      __dirname,
      "..",
      "data",
      `${county.toLowerCase()}.json`
    );

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        error: `No data found for ${county}`,
      });
    }

    const rawData = fs.readFileSync(filePath, "utf8");
    const countyData = JSON.parse(rawData);

    return res.json({
      clans: countyData.clans,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Failed to load clan data",
    });
  }
};