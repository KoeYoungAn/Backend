import { Person } from "../Model/Person.js";
export const addPersonController = async(req, res) => {
    try {
    console.log(req.body);
    const {email, name, age} = req.body;
    const newPerson = new Person({
        email,
        name,
        age
    })
    await newPerson.save();
    res.json({
        code:201,
        data:"success"
    })
} catch (error) {
    res.json({
        code: "401",
        data: error.message
    })
}

}

export const updatePerson= async(req, res) => {
    try {
        const {id,email, name, age} = req.body;
        const person= await Person.findByIdAndUpdate(
            id,
            {$set:{email:email, name:name, age:age}},
            {new:true}
        );
        res.json({
            code:201,
            data:person
        })
    } catch (error) {
        res.json({
            code: "401",
            data: error.message
        })
    }
}

export const removePerson= async(req, res) => {
    try {
        const {id} = req.body;
        await Person.findByIdAndDelete(id);
        res.json({
            code:201,
            data:"Person removed successfully"
        })

    } catch (error) {
        res.json({
            code: "401",
            data: error.message
        })
    }
}

export const fetchPerson= async(req, res) => {
    try {
        const {page, limit} = req.query;
        let skip= (page - 1) * limit;
        const person=await Person.find()
        .skip(skip)
        .limit(limit);
        res.json({
            code:201,
            data:person
        })
        
    } catch (error) {
        res.json({
            code: "401",
            data: error.message
        })
    }
}