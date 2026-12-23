const express = require("express");
const router = express.Router();

const Gallery = require("../models/Gallery");

router.get("/", async(req,res)=>{

    const data = await Gallery.find();

    res.json(data);
});

router.post("/", async(req,res)=>{

    const gallery = await Gallery.create(req.body);

    res.json(gallery);
});

router.put("/:id", async(req,res)=>{

    const item = await Gallery.findByIdAndUpdate(
      req.params.id,
      req.body,
      {new:true}
    );

    res.json(item);

});

router.delete("/:id", async(req,res)=>{

   await Gallery.findByIdAndDelete(req.params.id);

   res.json({
      message:"Deleted"
   });

});

module.exports = router;