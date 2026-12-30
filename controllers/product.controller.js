//  controller is simply logic and functions
//  Basically the goal of this page is to modularize all the functions to this pages .... eg router.get("/musicApi" , (req, res)=>{
//     res.send(musicApi)
// })
let nodemailer = require('nodemailer');
let message = " "
const ProductModel = require("../models/product.model");
  //  let nodemailer = require('nodemailer');
const displayAllStudents=(req,res)=>{
     let allStudents = [{firstname: "Joshua", Lastname:"Akinola", course: 'Web development' },
    {firstname: "Akinola", Lastname:"Ayobami", course: 'Data Analysis'},
    {firstname: "Adeola", Lastname:"Adunke", course: 'Data Science'}
]
           res.send(allStudents)
}
const displayWorld=(req,res)=>{res.send('My World of Possibilities');
}

const displayEjs=(req,res)=>{
     res.render("engine", {username:"Akinola", gender:"male"})
}

const displayCreateProductpage=(req,res)=>{
     //  message=" "  
      res.render("createproductpage",{message})  
     
}
const displayMusicapi=(req,res)=>{
     let musicApi = [ 
    {id:1,  songImage:"https://health.clevelandclinic.org/how-does-music-affect-the-brain" , artistName: "Burna-boy", songtitle: "Somebody", songUrl: "https://www.youtube.com/watch?v=jUkcAa_IBU0"
    },
     {id:2,  songImage:"https://www.google.com/imgres?q=nathaniel&imgurl=https%3A%2F%2Fi.scdn.co%2Fimage%2Fab6761610000e5eb11de9e26d17433c5d960c15f&imgrefurl=https%3A%2F%2Fopen.spotify.com%2Fartist%2F1ukmGETCwXTbgrTrkRDnmn&docid=GT-yoHg3bNO-eM&tbnid=Fpp7GuhhzsRKJM&vet=12ahUKEwj20ZSjiOiWAxVXUkEAHUEIIXAQnPAOegQIWRAA..i&w=640&h=640&hcb=2&ved=2ahUKEwj20ZSjiOiWAxVXUkEAHUEIIXAQnPAOegQIWRAA" , artistName: "Nathaniel-bassey", songtitle: "Imela", songUrl: "https://youtu.be/3x4wZoYSgks?si=lNSAgT4Pl8hNjh20"
    },
     {firstname: "Akinola", Lastname:"Ayobami", course: 'Data Analysis'},
    {firstname: "Adeola", Lastname:"Adunke", course: 'Data Science'}
]
       res.send(musicApi)
}

const displayPaid=(req,res)=>{
      res.status(200).send('Payment successful');
      alert("active") 
                                                             
}

const displayInfo=(req,res)=>{
    res.send('Fullstack web development')
}

const displayProductpage=(req,res)=>{
             ProductModel.find()
        .then((allProducts)=>{
            console.log(allProducts)
               // res.render("displayProductPage")
    res.render("displayProductpage",{allProducts})
        })
}

const path = require("path")

const displaySignin=(req,res)=>{
          res.sendFile(path.join(__dirname, "../SignIn.html")) 
             console.log(path.join(__dirname, "../SignIn.html"));
}

const displaySignUp=(req,res)=>{
          res.sendFile(path.join(__dirname, "../SignUp.html")) 
             console.log(path.join(__dirname, "../SignUp.html"));
}

const displayFakeapi=(req,res)=>{
      res.redirect('https://fakestoreapi.com/products');
}

const displayJoasyncsolutions=(req,res)=>{
     res.redirect('https://joasync-portfolio.vercel.app/')
}

const summitProduct=(req,res)=>{
    // nodemailer Setup
    let nodemailer = require('nodemailer');
    // transporter is simply a variable that will hold the configuration of the email service we want to use, in this case we are using gmail and also the authentication of the email we want to use to send the mail and also the password of that email, so for that we will have to create an email and also generate an app password for that email and also have to enable less secure app access in the security settings of that email
let transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    // gmail account and as for the password not the regular password instead the app password generated for that email and also have to enable less secure app access in the security settings of that email and two factor authentication has to be enabled for that email before generating the app password {gmail acct->manage acct-> security(turn 2 factor verication ON) tthen search for app password and create it}
    // user: 'ayobamiakinola96@gmail.com',
    // pass: 'udszjphwkewdsyth'
       user:process.env.GMAIL_USER,
    pass:process.env.GMAIL_PASS,
  }
});

let mailOptions = {
  from: 'ayobamiakinola96@gmail.com',
   to: 'matjos246@gmail.com',
  // also if is in a case of sending mail to multiple recipients can use array of email addresses instead of a single email address
   to: ['matjos246@gmail.com', 'ayobamiakinola96@gmail.com', 'akinlolutenten@gmail.com',"seyidami13@gmail.com"],
//  So whatever the user typed in the productName input field will be sent as the subject of the email and also the text of the email will be a congratulatory message for creating a new product
  subject: `Sending Email using Node.js using Nodemailer ${req.body.productName}`,
  text: '#Congratulations you have created a new products!',
  // attachment is simply a file that will be sent along with the email and also can be a pdf, image, video or any other file type and also can be a link to a file or a local file path and also can be an array of files and also can be an object with the properties of filename, path, contentType and also can be a buffer or a stream
  // html: `<h1 style="color: blue; background-color: yellow; width">Congratulations you have created a new products! <hr>
  //  </h1><p>Product Name: ${req.body.productName}</p><p>Product Price: ${req.body.productPrice}</p><p>Product Description: ${req.body.productDescription}</p>  <p>mailContent: ${mailContent}</p>`,
      html: mailContent
};

// function to send email or trigger it, generally transporter is a credential to send the mail and also more of which types of mail to use like gmail,hotmail,yahoomail or outlook etc all this information has to go to transporter and the other information thats goes into the transpoerter is the authentication basically reason for that is to verify the authorize and owner of the acct
transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});

// res.redirect("/product/createProduct")
// nodemailer Setup ends
           // res.render("createproductpage") 
    console.log("E don submit oooo");
    // next line enable us to save to an array after saying allProducts has been assign to empty array [] 
    // allProducts.push(req.body)
    console.log(req.body);
    // Now instead of saving to array rather to database by creating a form and its will be new instant model which takes in parameters (productname etc) which is already coming from req.body(if we console req.body what it will show are all this attributes) by saying 
    let form = new ProductModel(req.body)
    form.save()
    .then(()=>{
        console.log("its has saved oooo")
          message = "Product added Successfully !" 
          res.redirect("/product/createProduct")
    })
    .catch((err)=>{
            console.log(err,"it did not save oooo")
              message = "Product could not added Successfully !" 
              res.redirect("/product/createProduct")
    })
    // req is what the user typed by consoling the res or req it will show plenty info about it, both the one needed (this equally works like event and target in REACT )and not so to just filter out what needed(what the user typed) from the bunch of info given app.use()
    // console.log(req);
    // console.log(res);
}
// So for that displayWorld to be seen will have to export it and also bcus we have quite a bunch of function to export will export it as an Object
module.exports={displayWorld,displayEjs,displayCreateProductpage,displayProductpage, displayMusicapi,displayAllStudents, summitProduct,displayPaid, displayInfo,displaySignin,displaySignUp,displayFakeapi,displayJoasyncsolutions}
//Situation of needs to recieve mail after products added mostly custom, just how bank use to send customize message for every transaction, so for that we will have to use a package called nodemailer which is used to send mail and it is a nodejs module which allow us to send email from our server, so to install it we will have to use npm install nodemailer and also have to import it using require('nodemailer') and can store it in any variable for reuseability using npm install nodemailer