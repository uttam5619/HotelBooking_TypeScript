'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.sequelize.query(
      `
        ALTER TABLE Hotels
        ADD COLUMN deleted_at DATE
        DEFAULT null;
      `
    )
  },

  async down (queryInterface, Sequelize) {
    /*
    await queryInterface.sequelize.query(
      `
      ALTER TABLE Hotels
      DROP COLUMN deleted_at;
      `
    )
    */
    await queryInterface.removeColumn('hotels','deleted_at');
  }
};
