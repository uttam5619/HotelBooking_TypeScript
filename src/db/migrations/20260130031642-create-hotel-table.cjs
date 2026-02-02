

/** @type {import('sequelize-cli').Migration} */

module.exports= {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('Hotels', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type:'INTEGER'
      },
      name: {
        type: 'VARCHAR(255)',
        allowNull: false
      },
      address: {
        type: 'VARCHAR(255)',
        allowNull: false
      },
      rating: {
        type: 'FLOAT',
        allowNull: false
      },
      createdAt: {
        allowNull: false,
        type: 'DATE'
      },
      updatedAt: {
        allowNull: false,
        type: 'DATE'
      }                                          
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.sequelize.query(`
      DROP TABLE IF EXISTS Hotels
    `)
  }
};
