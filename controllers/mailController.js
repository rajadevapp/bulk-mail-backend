const FromMail = require("../models/fromMailModel");
const BulkMail = require("../models/bulkMailModel");
const { sendMail, getFromMail } = require("../helper/generalHelper");
const { json } = require("node:stream/consumers");

async function fromMailList(req, res) {
    const {email} = req.query;
    var result;
    
    try {
        result = await getFromMail(email)
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }

    return res.json({
        success: true,
        data: result
    });

}

async function getCurrentFromMail(req,res){
    let result;
    try {
        result = await getFromMail(req?.user?.email || '')
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }

    return res.json({
        success: true,
        data: result[0]
    });
}

async function bulkMailList(req, res) {
    const {email} = req.query;
    var result;
    
    try {
        result = await BulkMail.find({});
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }

    return res.json({
        success: true,
        data: result
    });

}

async function fromMailSave(req,res){
    const {email,password} = req.body;

    const getFromMailData =await  getFromMail(req.user.email);
    let fromMailSaveUpdate,message;
    if(getFromMailData.length == 0){
        try{
            fromMailSaveUpdate = await FromMail.create({
                email: email,
                password: password,
                current_user:req.user.id,
                current_user_email:req.user.email
            });
            message = 'From mail saved successfully'
        }catch(e){
            console.log('from mail save error: ', e.message);
            return res.json({success:false, message:e.message})
        }
    }else{
        try{
            fromMailSaveUpdate = await FromMail.updateOne(
                { current_user_email: req.user.email },
                {
                    $set: {
                        email: email,
                        password: password,
                    }
                }
            );
            message = 'From mail updated successfully'
        }catch(e){
            console.log('from mail update error: ', e.message);
            return res.json({success:false, message:e.message})
        }
    }
    return res.json({success:true, message: message});
}

async function bulkMailSave(req,res){
    const { subject, body, email_list } = req.body;
    let success = 0;
    let error = 0;
    const getFromMailData =await  getFromMail(req.user.email);
    console.log('getFromMailData: ',getFromMailData)
    if(getFromMailData.length == 0){
        return res.json({
            success:false,
            message:'From mail configuration is need'
        })
    }
    const fromMailData = getFromMailData[0]?.email || ''
    const passwordData = getFromMailData[0]?.password || '';
    
    try{
        await Promise.all(
            email_list.map(async (email) => {
                await BulkMail.create({
                    from_mail: fromMailData,
                    email:email,
                    subject:subject,
                    body:body,
                    date:new Date(),
                    current_user:req.user.id,
                    current_user_email:req.user.email
                })
            })
        );
    }catch(e){
        console.log('bulk email error message: ', e.message);
        return res.json({
            success:false,
            message: e.message
        })
    }

    try {
        await Promise.all(
            email_list.map(async (email) => {
                const mailResult = await sendMail(fromMailData, passwordData,email, subject, body);
                if (mailResult.rejected.length > 0) {
                    error++;
                } else {
                    success++;
                }
            })
        );
    } catch (e) {
        console.log('mail error message: ', e.message);    
        return res.json({
            success: false,
            message: e.message
        });
    }
    return res.json({
        success: true,
        message: 'Bulk mail process completed',
        total: email_list.length,
        sent: success,
        failed: error
    });
}

module.exports = { fromMailList,bulkMailSave,fromMailSave, bulkMailList,getCurrentFromMail };