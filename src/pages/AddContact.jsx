import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../index.css";


const AddContact = () => {
  const { id } = useParams();
  const cambiarRuta = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (id) {
      fetch("https://playground.4geeks.com/contact/agendas/felipe_agenda/contacts")
        .then(res => res.json())
        .then(data => {
          const contacto = data.contacts.find(contacto => contacto.id.toString() === id);
          if (contacto) {
            setName(contacto.name || "");
            setEmail(contacto.email || "");
            setPhone(contacto.phone || "");
            setAddress(contacto.address || "");
          }
        })
        .catch(err => console.log("Error al cargar contacto:", err));
    }
  }, [id]);

  const manejarSubmit = (e) => {
    e.preventDefault();
    const nuevoContacto = {
      name: name,
      email: email,
      phone: phone,
      address: address,
      agenda_slug: "felipe_agenda",
      image: `https://picsum.photos/seed/${Math.floor(Math.random() * 10000)}/100`
    };

    if (id) {
      fetch(`https://playground.4geeks.com/contact/agendas/felipe_agenda/contacts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoContacto)
      })
        .then(() => cambiarRuta("/"))
        .catch(err => console.log("Error al editar contacto:", err));
    } else {
      fetch("https://playground.4geeks.com/contact/agendas/felipe_agenda/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoContacto)
      })
        .then(() => cambiarRuta("/"))
        .catch(err => console.log("Error al crear contacto:", err));
    }
  };

  return (
    <div className="container">
      <h1>{id ? "Editar Contacto" : "Agregar Contacto"}</h1>
      <form onSubmit={manejarSubmit} className="formulario">
        <input className="form-control mb-2" placeholder="Nombre" value={name} onChange={e => setName(e.target.value)} />
        <input className="form-control mb-2" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="form-control mb-2" placeholder="Teléfono" value={phone} onChange={e => setPhone(e.target.value)} />
        <input className="form-control mb-2" placeholder="Dirección" value={address} onChange={e => setAddress(e.target.value)} />

        <button type="submit" className="btn btn-success me-2">
          {id ? "Actualizar" : "Agregar"}
        </button>
        {id && (
          <button type="button" className="btn btn-secondary" onClick={() => cambiarRuta("/")}>
            Volver al inicio
          </button>
        )}
      </form>
    </div>
  );
};

export default AddContact;
