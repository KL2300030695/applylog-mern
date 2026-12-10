import { MongoClient, ObjectId } from 'mongodb';

export async function connectStore(uri, dbName) {
  const client = new MongoClient(uri, {serverSelectionTimeoutMS: 5000});
  try {
    await client.connect();
    const db = client.db(dbName);
    await db.command({ping: 1});
    const collection = db.collection('applications');
    await collection.createIndex({createdAt:-1, _id:-1});
    await collection.createIndex({status:1, createdAt:-1, _id:-1});
    const serialize = ({_id, ...rest}) => ({id:_id.toHexString(), ...rest});
    return {
      close: () => client.close(),
      async list(status) {
        return (await collection.find(status ? {status} : {}).sort({createdAt:-1, _id:-1}).limit(200).toArray()).map(serialize);
      },
      async create(fields) {
        const doc = {...fields, createdAt:new Date()};
        const {insertedId} = await collection.insertOne(doc);
        return serialize({...doc, _id:insertedId});
      },
      async updateStatus(id, status) {
        const doc = await collection.findOneAndUpdate({_id:new ObjectId(id)}, {$set:{status}}, {returnDocument:'after'});
        return doc ? serialize(doc) : null;
      },
      async seed(rows) {
        await collection.bulkWrite(rows.map(row=>({updateOne:{filter:{company:row.company,role:row.role},update:{$setOnInsert:{...row,createdAt:new Date()}},upsert:true}})));
      }
    };
  } catch (err) {
    await client.close();
    throw err;
  }
}
