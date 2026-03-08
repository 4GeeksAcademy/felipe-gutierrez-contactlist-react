import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";


const Contacts = () => {
  const [contactos, setContactos] = useState([]);
  const cambiarRuta = useNavigate();

  useEffect(() => {
    fetch("https://playground.4geeks.com/contact/agendas/felipe_agenda/contacts")
      .then(res => res.json())
      .then(data => setContactos(data.contacts))
      .catch(err => console.log("Error:", err));
  }, []);

  const eliminarContacto = (id) => {
    if (!window.confirm("¿Seguro que quieres eliminar este contacto?")) return;
    fetch(`https://playground.4geeks.com/contact/agendas/felipe_agenda/contacts/${id}`, {
      method: "DELETE"
    })
      .then(() => fetch("https://playground.4geeks.com/contact/agendas/felipe_agenda/contacts"))
      .then(res => res.json())
      .then(data => setContactos(data.contacts))
      .catch(err => console.log("Error:", err));
  };

  return (
    <div className="container">
      <div className="header">
        <button className="btn btn-success" onClick={() => cambiarRuta("/add")}>
          Agregar nuevo contacto
        </button>
      </div>

      {contactos.length === 0 ? (
        <p>No hay contactos aún.</p>
      ) : (
        contactos.map(contacto => (
          <div key={contacto.id} className="contact-card">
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
              <button className="btn btn-primary btn-sm me-2" onClick={() => cambiarRuta(`/add/${contacto.id}`)}>
                <i className="fa fa-pencil"></i>
              </button>
              <button className="btn btn-danger btn-sm" onClick={() => eliminarContacto(contacto.id)}>
                <i className="fa fa-trash"></i>
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Contacts;
