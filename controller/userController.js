import User from '../model/userModel.js';
export const create=async(requestAnimationFrame,res)=>{
    try{
        const newUser=new User(requestAnimationFrame.body);
        const {email}=newUser; 
        const userExist=await User.findOne({email});
        if (userExist){
            return res.status(400).json({message:"User with this email already exists"});
        }
        const savedData= await newUser.save();
        res.status(200).json(savedData);

    }catch(error){
        res.status(500).json({errorMessage:error.message});
    }
}

export const getAllUsers = async (req, res) => {
  try {
    const userData = await User.find({});
    if (!userData || userData.length === 0) {
      return res.status(404).json({ message: "No user data found" });
    }
    res.status(200).json(userData);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};
export const update=async(req,res)=>{
    try{
        const id=req.params.id;
        const userExist=await User.findById(id);
        if(!userExist){
            return res.status(404).json({message:"User not found."});
        }
        const updatesData=await User.findByIdAndUpdate(id, req.body,{
            new:true
        })
        res.status(200).json(updatesData)
    }catch(error){
        res.status(500).json({errorMessage:error.message});
    }
}







