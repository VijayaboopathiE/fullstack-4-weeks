import "./index.css";

function Contact({title="Contact",color="grey"}) {
    return (
        <button type="button" className="btn" style={{backgroundColor:color}}>{title}</button>);
}

export default Contact;