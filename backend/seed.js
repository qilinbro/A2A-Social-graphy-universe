/**
 * Social Universe 示例数据初始化脚本
 * 用于在 Neo4j 数据库中创建示例用户和关系
 *
 * 使用方法：
 * node seed.js
 */

const neo4j = require('neo4j-driver');

const driver = neo4j.driver(
  'bolt://localhost:7687',
  neo4j.auth.basic('neo4j', 'password')
);

async function seedDatabase() {
  const session = driver.session();

  try {
    console.log('🌌 开始初始化 Social Universe 数据...\n');

    // 1. 清空数据库（可选）
    console.log('清空现有数据...');
    await session.run('MATCH (n) DETACH DELETE n');
    console.log('✅ 数据库已清空\n');

    // 2. 创建用户节点
    console.log('创建用户节点...');
    const users = [
      { id: '1', name: 'Alice', community: 'A', influence: 9 },
      { id: '2', name: 'Bob', community: 'A', influence: 7 },
      { id: '3', name: 'Charlie', community: 'B', influence: 8 },
      { id: '4', name: 'Dave', community: 'B', influence: 6 },
      { id: '5', name: 'Eve', community: 'C', influence: 9 },
      { id: '6', name: 'Frank', community: 'C', influence: 7 },
      { id: '7', name: 'Grace', community: 'A', influence: 5 },
      { id: '8', name: 'Henry', community: 'B', influence: 8 },
      { id: '9', name: 'Iris', community: 'C', influence: 6 },
      { id: '10', name: 'Jack', community: 'A', influence: 7 },
    ];

    for (const user of users) {
      await session.run(
        `CREATE (u:User {id: $id, name: $name, community: $community, influence: $influence})`,
        user
      );
    }
    console.log(`✅ 创建了 ${users.length} 个用户\n`);

    // 3. 创建好友关系
    console.log('创建好友关系...');
    const friendships = [
      // 社区 A 内部
      ['1', '2'],  // Alice - Bob
      ['1', '7'],  // Alice - Grace
      ['2', '10'], // Bob - Jack
      ['7', '10'], // Grace - Jack
      
      // 社区 B 内部
      ['3', '4'],  // Charlie - Dave
      ['3', '8'],  // Charlie - Henry
      ['4', '8'],  // Dave - Henry
      
      // 社区 C 内部
      ['5', '6'],  // Eve - Frank
      ['5', '9'],  // Eve - Iris
      ['6', '9'],  // Frank - Iris
      
      // 跨社区连接
      ['1', '3'],  // Alice - Charlie
      ['2', '4'],  // Bob - Dave
      ['3', '5'],  // Charlie - Eve
      ['4', '6'],  // Dave - Frank
      ['7', '8'],  // Grace - Henry
      ['8', '9'],  // Henry - Iris
      ['1', '5'],  // Alice - Eve
      ['2', '6'],  // Bob - Frank
      ['10', '9'], // Jack - Iris
    ];

    for (const [user1, user2] of friendships) {
      await session.run(
        `MATCH (u1:User {id: $id1}), (u2:User {id: $id2})
         CREATE (u1)-[:FRIEND]->(u2), (u2)-[:FRIEND]->(u1)`,
        { id1: user1, id2: user2 }
      );
    }
    console.log(`✅ 创建了 ${friendships.length} 个好友关系\n`);

    // 4. 验证数据
    console.log('📊 数据验证...');
    const userCount = await session.run('MATCH (u:User) RETURN COUNT(u) as count');
    const relationshipCount = await session.run('MATCH ()-[r:FRIEND]-() RETURN COUNT(r) as count');

    const userCountValue = userCount.records[0].get('count').toNumber();
    const relationshipCountValue = relationshipCount.records[0].get('count').toNumber();

    console.log(`✅ 总用户数: ${userCountValue}`);
    console.log(`✅ 总关系数: ${relationshipCountValue}\n`);

    // 5. 显示统计信息
    console.log('📈 社区统计:');
    const communityStats = await session.run(
      `MATCH (u:User)
       RETURN u.community as community, COUNT(u) as count, AVG(u.influence) as avgInfluence, MAX(u.influence) as maxInfluence
       ORDER BY community`
    );

    communityStats.records.forEach(record => {
      const community = record.get('community');
      const count = record.get('count').toNumber();
      const avgInfluence = record.get('avgInfluence').toFixed(1);
      const maxInfluence = record.get('maxInfluence').toNumber();
      
      console.log(`  社区 ${community}: ${count} 人, 平均影响力: ${avgInfluence}, 最大影响力: ${maxInfluence}`);
    });

    console.log('\n🌌 Social Universe 数据初始化完成！');
    console.log('现在您可以启动后端和前端应用来查看社交图谱。\n');

  } catch (error) {
    console.error('❌ 初始化过程中出错:', error);
  } finally {
    await session.close();
    await driver.close();
  }
}

// 运行初始化
seedDatabase();
