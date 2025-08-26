const mongoose = require("mongoose");
const { Schema } = mongoose;
const ObjectId = mongoose.Schema.Types.ObjectId;

const userSchema = new Schema({
    email: {type: String, unique: true},
    password: String,
    firstName: String,
    lastName: String
});

const adminSchema = new Schema({
    email: {type: String, unique: true},
    password: String,
    firstName: String,
    lastName: String
})

const courseSchema = new Schema({
    title: String,
    description: String,
    price: Number,
    image: String
})

const purchaseSchema = new Schema({
    userId: {type:ObjectId, ref: 'User'},
    courseId: {type:ObjectId, ref: 'Course'}
})

const User = mongoose.model('User', userSchema)
const Admin = mongoose.model('Admin', adminSchema)
const Course = mongoose.model('Course', courseSchema)
const Purchase = mongoose.model('Purchase', purchaseSchema)

module.exports = {
    User,
    Admin,
    Course,
    Purchase
};