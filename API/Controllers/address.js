import { Address } from "../Models/Address.js";

export const addAddress = async (req, res) => {
  let { fullName, address, city, state, country, pinCode, phoneNumber } =
    req.body;

  let userAddress = await Address.create({
    userId: req.user,
    fullName,
    address,
    city,
    state,
    country,
    pinCode,
    phoneNumber,
  });

  res.json({message:"Address added",userAddress,success:true})
};

export const getAddress = async(req,res)=>{
  let address = await Address.find({userId:req.user}).sort({createdAt:-1});
  res.json({message:"address",userAddress:address[0]})
}