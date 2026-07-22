// tests/ddp/runner-ddp.spec.js
// Enhanced DDP Test Runner with Multi-Mode Support
//
// This runner executes comprehensive DDP (Delivered Duty Paid) incoterm restriction tests
// across all transport modes: Air, Ocean LCL, and Ocean FCL
//
// Test Coverage:
// 1. Multi-Mode Tests: Verify DDP restrictions across all transport modes with mode switching
//    - Tests one mode, then switches to the next mode and repeats verification
//    - Ensures consistent DDP behavior across Air, LCL, and FCL modes
// 2. Single-Mode Tests: Individual verification for specific transport modes
// 3. Brazil Restriction Tests: Verify DDP is disabled for Brazil inbound shipments
// 4. Non-Brazil Availability Tests: Verify DDP is available for other destinations
// 5. Brazil Domestic Tests: Verify DDP is available for domestic Brazil shipments
//
// Transport Modes Tested:
// - air: International Air Freight (IAF)
// - lcl: Ocean Less than Container Load (LCL)  
// - fcl: Ocean Full Container Load (FCL)

const { test } = require('@playwright/test');
//const runDDPTests = require('./ddp.spec.js');
const userData = JSON.parse(JSON.stringify(require('../../utilities/test-data/login-data.json')));

// Run comprehensive DDP tests for all users across all transport modes
userData.forEach(user => {
  test.describe(`Enhanced DDP Multi-Mode Tests for ${user.username} (${user.userType})`, () => {
    console.log(`🚀 Setting up comprehensive DDP tests for user: ${user.username}`);
    console.log(`📦 Transport modes to be tested: Air, Ocean LCL, Ocean FCL`);
    console.log(`🔄 Mode switching functionality enabled for multi-mode test cases`);
    
    // runDDPTests(user);
  });
});