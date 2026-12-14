const express = require("express");
const router = express.Router();
const PropertyService = require("../services/propertyService");

// GET properties 
router.get("/", async (req, res, next) => {
    try {
        const { propertyID } = req.query;

        return res.json(
            await PropertyService.getAllProps()
        )
    } catch (err) {
        next(err);
    }
})

// DELETE PROPERTIES
router.delete("/delete", async (req, res, next) => {
    try {
        let propertyId = req.query
        await PropertyService.deleteOne(propertyId)
    } catch (err) {
        next(err);
    }
})