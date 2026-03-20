const AboutPage = () => {
  return (
    
    <div className="container mt-5">
      <form>

        <label htmlFor="fname" className="form-label">First Name</label>
        <input
          type="text"
          id="fname"
          name="firstname"
          placeholder="Your name.."
          className="form-control mb-3"
        />

        <label htmlFor="lname" className="form-label">Last Name</label>
        <input
          type="text"
          id="lname"
          name="lastname"
          placeholder="Your last name.."
          className="form-control mb-3"
        />

        <label htmlFor="country" className="form-label">Country</label>
        <select
          id="country"
          name="country"
          className="form-select mb-3"
        >
          <option value="australia">Australia</option>
          <option value="canada">Canada</option>
          <option value="usa">USA</option>
        </select>

        <label htmlFor="subject" className="form-label">Subject</label>
        <textarea
          id="subject"
          name="subject"
          placeholder="Write something.."
          className="form-control mb-3"
          style={{ height: "200px" }}
        ></textarea>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>

      </form>
    </div>
  );
};

export default AboutPage;