const Task=require('../models/Task');
exports.createTask=async(req,res)=>{
    try{
        
        const task=await Task.create({
            title: req.body.title,
            description: req.body.description,
            status: req.body.status||`pending`,
            user: req.user._id,
        });
        res.status(201).json({message:'Task created successfully',task});
    }catch(err){
        return res.status(500).json({message:'Server error'});
    }
};