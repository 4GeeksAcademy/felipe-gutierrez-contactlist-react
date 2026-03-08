import "../index.css";


const ContactCard = ({ contacto, editar, eliminar }) => {
  return (
    <div className="contact-card">
      <img
        src={contacto.image || `https://picsum.photos/seed/${contacto.id}/100`}
        alt="avatar"
        className="contact-avatar"
      />
      <div className="contact-info">
        <h5>{contacto.name}</h5>
        <p>Email: {contacto.email}</p>
        <p>Teléfono: {contacto.phone}</p>
        <p>Dirección: {contacto.address}</p>
      </div>
      <div className="contact-actions">
        <button className="btn btn-primary btn-sm me-2" onClick={() => editar(contacto.id)}>
          <i className="fa fa-pencil"></i>
        </button>
        <button className="btn btn-danger btn-sm" onClick={() => eliminar(contacto.id)}>
          <i className="fa fa-trash"></i>
        </button>
      </div>
    </div>
  );
};

export default ContactCard;
