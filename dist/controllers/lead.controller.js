"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leadController = void 0;
const lead_service_1 = require("../services/lead.service");
exports.leadController = {
    getAll(req, res, next) {
        try {
            const data = lead_service_1.leadService.getAll();
            res.status(200).json(data);
        }
        catch (err) {
            next(err);
        }
    },
    getById(req, res, next) {
        try {
            const lead = lead_service_1.leadService.getById(req.params.id);
            res.status(200).json(lead);
        }
        catch (err) {
            next(err);
        }
    },
    create(req, res, next) {
        try {
            const lead = lead_service_1.leadService.create(req.body);
            res.status(201).json(lead);
        }
        catch (err) {
            next(err);
        }
    },
    addInteraction(req, res, next) {
        try {
            const lead = lead_service_1.leadService.addInteraction(req.params.id, req.body);
            res.status(201).json(lead);
        }
        catch (err) {
            next(err);
        }
    },
    patchStatus(req, res, next) {
        try {
            const lead = lead_service_1.leadService.patchStatus(req.params.id, req.body);
            res.status(200).json(lead);
        }
        catch (err) {
            next(err);
        }
    },
};
