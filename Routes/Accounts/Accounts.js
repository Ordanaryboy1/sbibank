const express = require('express');
const Accounts = express.Router();
const {get, post, deleteacc, patch, put} = require('../../Controllers/Accounts/Accounts')
const validateSchema = require('../../Controllers/Accounts/AccountsValid');


/**
 * @swagger
 * /show:
 *   get:
 *     summary: Get all account data
 *     tags: [Accounts]
 *     responses:
 *       200:
 *         description: Successfully retrieved accounts
 */


/**
 * @swagger
 * /showdata:
 *   post:
 *     summary: Add a new account
 *     tags: [Accounts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               acc_id:
 *                 type: string
 *               customer_id:
 *                 type: integer
 *               acc_num:
 *                 type: string
 *               balance:
 *                 type: number
 *     responses:
 *       201:
 *         description: Account added successfully
 */


/**
 * @swagger
 * /remove/{acc_id}:
 *   delete:
 *     summary: Delete an account by ID
 *     tags: [Accounts]
 *     parameters:
 *       - in: path
 *         name: acc_id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Account deleted successfully
 */


/**
 * @swagger
 * /update/{acc_id}:
 *   patch:
 *     summary: Partially update an account by ID
 *     tags: [Accounts]
 *     parameters:
 *       - in: path
 *         name: acc_id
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
 *         description: Account updated successfully
 */


/**
 * @swagger
 * /del/{acc_id}:
 *   put:
 *     summary: Fully update or replace account by ID
 *     tags: [Accounts]
 *     parameters:
 *       - in: path
 *         name: acc_id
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
 *         description: Account replaced successfully
 */

Accounts.get('/show', get);
Accounts.post('/showdata',validateSchema, post);
Accounts.delete('/remove/:acc_id', deleteacc)
Accounts.patch('/update/:acc_id', patch);
Accounts.put('/del/:acc_id', put)


module.exports = Accounts;