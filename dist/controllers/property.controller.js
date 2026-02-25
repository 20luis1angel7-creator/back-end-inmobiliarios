"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.propertyController = void 0;
const property_service_1 = require("../services/property.service");
exports.propertyController = {
    getAll(req, res, next) {
        try {
            const data = property_service_1.propertyService.getAll();
            res.status(200).json(data);
        }
        catch (err) {
            next(err);
        }
    },
    create(req, res, next) {
        try {
            const property = property_service_1.propertyService.create(req.body);
            res.status(201).json(property);
        }
        catch (err) {
            next(err);
        }
    },
    update(req, res, next) {
        try {
            const property = property_service_1.propertyService.update(req.params.id, req.body);
            res.status(200).json(property);
        }
        catch (err) {
            next(err);
        }
    },
    patchStatus(req, res, next) {
        try {
            const property = property_service_1.propertyService.patchStatus(req.params.id, req.body);
            res.status(200).json(property);
        }
        catch (err) {
            next(err);
        }
    },
};
