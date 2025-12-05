const express = require('express');
const Details = express.Router();
const {get, post, deletedet, patch, put} = require('../../Controllers/Details/Detail')
const validateSchema = require('../../Controllers/Details/DetailValid');

/**
 * @swagger
 * /view:
 *   get:
 *     summary: Get all data
 *     responses:
 *       200:
 *         description: Successfully retrieved data
 */


/**
 * @swagger
 * /adddata:
 *   post:
 *     summary: Add new data
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               phoneno:
 *                 type: string
 *     responses:
 *       201:
 *         description: Data added successfully
 */

/**
 * @swagger
 * /rem/{id}:
 *   delete:
 *     summary: Delete data by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Data deleted successfully
 */


/**
 * @swagger
 * /upd/{id}:
 *   patch:
 *     summary: Partially update data by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Data updated successfully
 */

Details.get('/view', get);
Details.post('/adddata',validateSchema, post);
Details.delete('/rem/:id', deletedet)
Details.patch('/upd/:id', patch);
Details.put('/dele/:id', put)



module.exports = Details;