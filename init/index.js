const mongoose=require('mongoose');
const initData=require('./data.js');
const Listing=require('../model/listing.js');
main().then((res)=>{
    console.log('connected to db')
}).catch(err => {
    console.log(err)});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');

}
const initDB= async()=>{
   await Listing.deleteMany({});
   initData.data=initData.data.map((obj)=>({...obj,owner: "6881f3469bf2c16217f2d9dd"}));
   await Listing.insertMany(initData.data);
   console.log('Data was initialised');
}

initDB();
