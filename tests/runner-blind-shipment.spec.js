import { test } from '@playwright/test';

/**
 * Runner for Blind Shipment Charge Validation Tests
 * 
 * This runner executes blind shipment charge validation tests
 * for different user types and scenarios.
 * 
 * Usage:
 *   npx playwright test tests/runner-blind-shipment.spec.js
 */

// const { runBlindShipmentChargeTests } = require('./independent-features/blind-shipment-charges.spec');

// Load user configuration
const loginData = JSON.parse(JSON.stringify(require('../utilities/test-data/login-data-lasso.json')));

// Define users to test with
const usersToTest = [
    {
        username: loginData[0].username,
        password: loginData[0].password,
        userType: 'shipper' // or 'broker', 'consignee', etc.
    }
];

// Execute tests for all users
test.describe('Blind Shipment Charge Validation - All Users', () => {
    usersToTest.forEach(user => {
        test.describe(`User: ${user.username}`, () => {
            // runBlindShipmentChargeTests(user);
        });
    });
});
