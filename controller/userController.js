// import User from '../model/userModel.js';
// export const create=async(requestAnimationFrame,res)=>{
//     try{
//         const newUser=new User(requestAnimationFrame.body);
//         const {email}=newUser; 
//         const userExist=await User.findOne({email});
//         if (userExist){
//             return res.status(400).json({message:"User with this email already exists"});
//         }
//         const savedData= await newUser.save();
//         res.status(200).json(savedData);

//     }catch(error){
//         res.status(500).json({errorMessage:error.message});
//     }
// }

// export const getAllUsers = async (req, res) => {
//   try {
//     const userData = await User.find({});
//     if (!userData || userData.length === 0) {
//       return res.status(404).json({ message: "No user data found" });
//     }
//     res.status(200).json(userData);
//   } catch (error) {
//     res.status(500).json({ errorMessage: error.message });
//   }
// };
// export const update=async(req,res)=>{
//     try{
//         const id=req.params.id;
//         const userExist=await User.findById(id);
//         if(!userExist){
//             return res.status(404).json({message:"User not found."});
//         }
//         const updatesData=await User.findByIdAndUpdate(id, req.body,{
//             new:true
//         })
//         res.status(200).json(updatesData)
//     }catch(error){
//         res.status(500).json({errorMessage:error.message});
//     }
// }

import User from "../model/userModel.js";

// CREATE User
export const createUser = async (req, res) => {
  try {
    const newUser = new User(req.body);
    const { email } = newUser;

    // Check if user already exists
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User with this email already exists" });
    }

    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

// READ - Get all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({});
    if (!users || users.length === 0) {
      return res.status(404).json({ message: "No users found" });
    }
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

// READ - Get single user by ID
export const getUserById = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

// UPDATE user
export const updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    const userExist = await User.findById(id);

    if (!userExist) {
      return res.status(404).json({ message: "User not found" });
    }

    const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true });
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

// DELETE user
export const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const userExist = await User.findById(id);

    if (!userExist) {
      return res.status(404).json({ message: "User not found" });
    }

    await User.findByIdAndDelete(id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};






