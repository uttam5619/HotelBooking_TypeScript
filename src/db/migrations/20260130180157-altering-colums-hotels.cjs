'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.sequelize.query(
      `
        ALTER TABLE Hotels
        ADD COLUMN 
        description VARCHAR(255) DEFAULT NULL;
      `
    )
  },

  async down (queryInterface, Sequelize) {
     await queryInterface.sequelize.query(`
      ALTER TABLE Hotels
      DROP Column description;
    `)
  }
};
