import './AdminAbout.scss';
import useFetch from '../../utils/hooks';
import { API_URL } from '../../main';

function AdminAbout() {
  const { data, loading, error } = useFetch(`${API_URL}/about`);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!data || !data.about_me) return <div>No data</div>;

  const aboutMe = data.about_me;
  const education = data.categories?.education || [];
  const experience = data.categories?.experience || [];
  const skills = data.categories?.skills || [];
  const biography = data.categories?.biography || '';

  return (
    <div className="admin-panel">
      <div className="admin-panel__content">
        {/* Main Information */}
        <section className="admin-panel__section">
          <h3 className="admin-panel__title">Main Information</h3>
          <form className="admin-panel__form">
            <input className="admin-panel__input" placeholder="Name" defaultValue={aboutMe.name} />
            <input className="admin-panel__input" placeholder="Profession" defaultValue={aboutMe.profession} />
            <textarea 
              className="admin-panel__textarea" 
              placeholder="About" 
              rows={3} 
              defaultValue={aboutMe.summary}
            />
            <button className="admin-panel__btn" type="submit">Save</button>
          </form>
        </section>

        {/* Education */}
        <section className="admin-panel__section">
          <h3 className="admin-panel__title">Education</h3>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Institution</th>
                <th>Years</th>
                <th>Degree</th>
                <th>Specialty</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {education.map((edu, idx) => (
                <tr key={idx}>
                  <td data-label="Institution">{edu.place}</td>
                  <td data-label="Years">{edu.years}</td>
                  <td data-label="Degree">{edu.degree}</td>
                  <td data-label="Specialty">{edu.specialty}</td>
                  <td>
                    <button className="admin-panel__btn admin-panel__btn--small">✏️</button>
                    <button className="admin-panel__btn admin-panel__btn--small">🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="admin-panel__btn admin-panel__btn--add">+ Add</button>
        </section>

        {/* Work Experience */}
        <section className="admin-panel__section">
          <h3 className="admin-panel__title">Work Experience</h3>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Position</th>
                <th>Years</th>
                <th>Description</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {experience.map((exp, idx) => (
                <tr key={idx}>
                  <td data-label="Company">{exp.company}</td>
                  <td data-label="Position">{exp.role}</td>
                  <td data-label="Years">{exp.years}</td>
                  <td data-label="Description">
                    <ul>
                      {exp.description.map((desc, i) => <li key={i}>{desc}</li>)}
                    </ul>
                  </td>
                  <td>
                    <button className="admin-panel__btn admin-panel__btn--small">✏️</button>
                    <button className="admin-panel__btn admin-panel__btn--small">🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="admin-panel__btn admin-panel__btn--add">+ Add</button>
        </section>

        {/* Skills */}
        <section className="admin-panel__section">
          <h3 className="admin-panel__title">Skills</h3>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Technology</th>
                <th>Description</th>
                <th>Level</th>
                <th>Category</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {skills.map((skill, idx) => (
                <tr key={idx}>
                  <td data-label="Technology">{skill.technology}</td>
                  <td data-label="Description">{skill.description}</td>
                  <td data-label="Level">{skill.level}</td>
                  <td data-label="Category">{skill.category}</td>
                  <td>
                    <button className="admin-panel__btn admin-panel__btn--small">✏️</button>
                    <button className="admin-panel__btn admin-panel__btn--small">🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="admin-panel__btn admin-panel__btn--add">+ Add</button>
        </section>

        {/* Biography */}
        <section className="admin-panel__section">
          <h3 className="admin-panel__title">Biography</h3>
          <form className="admin-panel__form">
            <textarea className="admin-panel__textarea" placeholder="Biography" rows={4} defaultValue={biography} />
            <button className="admin-panel__btn" type="submit">Save</button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default AdminAbout; 