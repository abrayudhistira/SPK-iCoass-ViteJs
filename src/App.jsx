/* eslint-disable react/prop-types */
import React, { useState, useEffect } from "react";
import { pilihGejala } from "./pilihGejala.jsx";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function App() {

  const [recommendations, setRecommendations] = useState ({
    recommendation: '',
    recommendation2: '',
    recommendation3: ''
  })

  const [noResults, setNoResults] = useState(false);
  const [showModal, setShowModal] = useState(false);


  
  const [nationalSubjects, setNationalSubjects] = useState([
    { id: 'Gusikemerahan', name: 'Gusi kemerahan', value: 0, checked: false },
    { id: 'Gusibengkak', name: 'Gusi bengkak', value: 0, checked: false },
    { id: 'Gusimudahberdarah', name: 'Gusi mudah berdarah', value: 0, checked: false },
    { id: 'Gusibertangkai', name: 'Gusi bertangkai', value: 0, checked: false },
    { id: 'Gusiturun ', name: 'Gusi turun ', value: 0, checked: false },
    { id: 'Gusitidakadarasasakit', name: 'Gusi tidak ada rasa sakit', value: 0, checked: false },
    { id: 'Gusiterasasakit', name: 'Gusi terasa sakit', value: 0, checked: false },
    { id: 'Gusiterasagatal ', name: 'Gusi terasa gatal ', value: 0, checked: false },
    { id: 'Sakitatautidaknyamansaatmengunyah', name: 'Sakit atau tidak nyaman saat mengunyah/menggigit', value: 0, checked: false },
    // { id: 'KonsumsiobatsepertipilKB', name: 'Konsumsi obat seperti pil KB/beta blocker/immunosupresan', value: 0, checked: false },
    // { id: 'Kebiasaanmerokok', name: 'Kebiasaan merokok', value: 0, checked: false },
    // { id: 'Gigiterlihatpanjang', name: 'Gigi terlihat panjang', value: 0, checked: false },
    // { id: 'Sedanghamil', name: 'Sedang hamil', value: 0, checked: false },
    // { id: 'Sedangmemakaibehel', name: 'Sedang memakai behel', value: 0, checked: false },
  ]);

  const [additionalSubjects, setAdditionalSubjects] = useState([
    { id: 'Terdapatkaranggigi', name: 'Terdapat karang gigi', value: 0, checked: false },
    { id: 'Baumulut', name: 'Bau mulut', value: 0, checked: false },
    { id: 'Terdapatselaputputihdigusi', name: 'Terdapat selaput putih di gusi', value: 0, checked: false },
    { id: 'Bengkakkemerahanpadagusiadaputihdibagiantengah', name: 'Bengkak kemerahan pada gusi ada putih dibagian tengah', value: 0, checked: false },
    { id: 'Gigigoyang ', name: 'Gigi goyang', value: 0, checked: false },
    { id: 'Gigitibatibagoyang', name: 'Gigi tiba-tiba goyang', value: 0, checked: false },
    { id: 'Gigiterlihatpanjang', name: 'Gigi terlihat panjang', value: 0, checked: false },
    { id: 'Akargigiterlihat ', name: ' Akar gigi terlihat ', value: 0, checked: false },
    { id: 'Terdapatrasabesi', name: 'Terdapat rasa besi', value: 0, checked: false },
    { id: 'Mulutterasacairanamis', name: 'Mulut terasa cairan amis', value: 0, checked: false },
    { id: 'Bengkakdannyeritekanpadabagianpipi', name: 'Bengkak dan nyeri tekan pada bagian pipi/bawah telinga', value: 0, checked: false },
    { id: 'Demam', name: 'Demam', value: 0, checked: false },
    { id: 'Penyakitgula', name: 'Penyakit gula (DM)', value: 0, checked: false },
    // ... (add other additional subjects as needed)
  ]);


  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.0/css/all.min.css';
    document.head.appendChild(link);

    // Cleanup
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const calculateResultAndSelectMajor = () => {
    // Extract scores from the subjectData array
    const nationalSubjectScores = nationalSubjects.map((subject) => subject.value);
    console.log('isi nationalSubjectScores', nationalSubjectScores);

    const additionalSubjectsScores = additionalSubjects.map((subject) => subject.value);
    console.log('isi additionalSubjectsScores', additionalSubjectsScores);
    const allScoresZero = nationalSubjectScores.every(score => score === 0) && additionalSubjectsScores.every(score => score === 0);
    if (allScoresZero) {
      setNoResults(true);
      setShowModal(true);
      console.log('Tidak Ada Hasil')
      return;
    }
    // Call pilihJurusan with the extracted scores
    // Bobot
    // const bobot = [ 0,5, 0,75, 1,5, 0,1, 1,75, 0,1, 3,25, 2, 2,25, 1, 0,1, 0,1, 3, 2,5, 2,25, 0,1, 0,1, 0,1, 0,1, 3,5, 0,1, 2,75, 0,1, 1,25, 0,1, 0,1, 0,1, 0,1];
    // Menggunakan Checklist sebagai bobot
    const checklistbobot = nationalSubjects.map(subject => subject.checked ? 5 : 1.5) .concat(additionalSubjects.map(subject => subject.checked ? 5 : 0.5));
    const prodi = [ "Periodontitis kronis", "Periodontitis agresif", "Abses periodontal" , "Gingivitis marginalis cronis", "Acute necrotic ulcerative gingivitis (ANUG)", "Enlargement gingiva"]
    const top3Prodi = pilihGejala(...nationalSubjectScores, ...additionalSubjectsScores, checklistbobot, prodi);
    // Log the national subject scores and eligible majors
    //console.log('National Subject Scores:', nationalSubjectScores);

    if (top3Prodi.length === 0) {
      console.log('Tidak Ada Hasil.');
    } else {
      console.log('3 Rekomendasi Diagnosa Penyakit', top3Prodi);
      // Provide a recommendation based on the first eligible major (you can customize this logic)
      const recommendation = `1. Penyakit ${top3Prodi[0]}`;
      const recommendation2 =`2. Penyakit ${top3Prodi[1]}`;
      const recommendation3 =`3. Penyakit ${top3Prodi[2]}`;
      setRecommendations({recommendation, recommendation2, recommendation3});
      console.log(recommendation);
      console.log(recommendation2);
      console.log(recommendation3);
    }
  };
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const sliders = document.querySelectorAll('input[type="range"]');
      sliders.forEach(function (slider) {
        slider.oninput = function () {
          const valueDiv = this.parentNode.parentNode.querySelector('.value');
          valueDiv.textContent = this.value;
        };

        slider.addEventListener('mousemove', function () {
          const x = slider.value;
          const color = `linear-gradient(90deg, rgb(54, 206, 4) ${x}%, rgb(214, 214, 214) ${x}%)`;
          slider.style.background = color;
        });
      });
    }
  }, []); // Empty dependency array to run once on component mount

  const handleInputChange = (subjects, setSubjects, id, value) => {
    setSubjects((prevSubjects) =>
      prevSubjects.map((subject) => (subject.id === id ? { ...subject, value: Number(value) } : subject))
    );
  };

  const handleCheckboxChange = (subjects, setSubjects, id) => {
    setSubjects((prevSubjects) =>
      prevSubjects.map((subject) => (subject.id === id ? { ...subject, checked: !subject.checked } : subject))
    );
  };

  return (
    <div>
      <header>
        <div className="logo-container">
          <img className="logo" src="Image/Logo UMY.png" alt="logo" />
        </div>
        <div className="square1" alt="square1"></div>
        <div>
          <img className="biro" src="Image/Unggul_2022.png" alt="biro" />
          <img className="KampusMerdeka" src="Image/Kampusmerdeka2.png" alt="KampusMerdeka" />
        </div>
        <div className="square" alt="square"></div>
        <div>
          <img className="akreditasi" src="Image/Akreditas A.png" alt="akreditasi" />
          <img className="akreditasiA" src="Image/Akreditasi A.png" alt="AkreditasA" />
        </div>
        <h1>Diagnosa Penyakit RSGM Universitas Muhammadiyah Yogyakarta</h1>
        <p>Selamat datang disistem prediksi</p>
        <p>Sistem ini akan merekomendasikan diagnosa sementara penyakit berdasarkan gejala yang dialami oleh pengguna</p>

        {/* Social Media Icons */}
        <div className="container">
          <p>Tentang Kami :</p>
          <a href="https://www.facebook.com/UMYogya/?locale=id_ID">
            <div className="sec facebook" data-tip="Facebook">
              <div className="icon">
                <i className="fab fa-facebook fa-lg"></i>
              </div>
              <text>Facebook</text>
            </div>
          </a>
          <a href="https://www.instagram.com/umyogya/">
            <div className="sec instagram" data-tip="Instagram">
              <div className="icon">
                <i className="fab fa-instagram fa-lg"></i>
              </div>
              <text>Instagram</text>
            </div>
          </a>
          <a href="https://www.youtube.com/user/umyogya">
            <div className="sec youtube" data-tip="Youtube">
              <div className="icon">
                <i className="fab fa-youtube fa-lg"></i>
              </div>
              <text>Youtube</text>
            </div>
          </a>
          <a href="https://twitter.com/UMYogya">
            <div className="sec twitter" data-tip="Twitter">
              <div className="icon">
                <i className="fab fa-twitter fa-lg"></i>
              </div>
              <text>Twitter</text>
            </div>
          </a>
          <a href="https://www.umy.ac.id/">
            <div className="sec browser" data-tip="umy.ac.id">
              <div className="icon">
                <i className="fas fa-globe fa-lg"></i>
              </div>
              <text>UMY</text>
            </div>
          </a>
        </div>
      </header>

      <main>
        <div>
          <h1>Gejala Penyakit Gusi</h1>
        </div>
        <div>
        </div>
        <div className="subject-list">
          {nationalSubjects.map((subject) => (
            <div key={subject.id} className="card">
              <div className="range-card">
              <input
                type="checkbox"
                className="checkbox-custom"
                checked={subject.checked}
                onChange={() => handleCheckboxChange(nationalSubjects, setNationalSubjects, subject.id)}
              />
                <label htmlFor={subject.id}>{subject.name}</label> 
                <input
                  id={subject.id}
                  type="range"
                  min="0"
                  max="2"
                  defaultValue="0"
                  onChange={(e) =>
                    handleInputChange(nationalSubjects, setNationalSubjects, subject.id, e.target.value)
                  }
                />
              </div>
              <div className="value">{subject.value}</div>
            </div>
          ))}
        </div>

        <div>
          <h1>Gejala Penyakit Gusi</h1>
        </div>
        <div className="subject-list">
          {additionalSubjects.map((subject) => (
            <div key={subject.id} className="card">
              <div className="range-card">
              <input
                type="checkbox"
                className="checkbox-custom"
                checked={subject.checked}
                onChange={() => handleCheckboxChange(additionalSubjects, setAdditionalSubjects, subject.id)}
              />
                <label htmlFor={subject.id}>{subject.name}</label> 
                <input
                  id={subject.id}
                  type="range"
                  min="0"
                  max="2"
                  defaultValue="0"
                  onChange={(e) =>
                    handleInputChange(additionalSubjects, setAdditionalSubjects, subject.id, e.target.value)
                  }
                />
              </div>
              <div className="value">{subject.value}</div>
            </div>
          ))}
        </div>
      </main>
      <ModalCreate recommendations={recommendations} noResults={noResults} show={showModal} calculate={calculateResultAndSelectMajor}/>
    </div>
  );
}

class ModalCreate extends React.Component {
  constructor() {
    super();
    this.state ={
      show : false,
      recommendation: '' // State untuk menyimpan rekomendasi jurusan
    }

    this.handleClose = this.handleClose.bind(this);
    this.handleShow = this.handleShow.bind(this);
    this.calculateResultAndSelectMajor = this.calculateResultAndSelectMajor.bind(this);
  }

  handleClose() {
    this.setState({
      show : false
    })
  }

  handleShow() {
    this.setState({
      show : true
    })
  }

  calculateResultAndSelectMajor() {
    const nationalSubjectScores = this.nationalSubjects.map((subject) => subject.value);
    console.log('isi nationalSubjectScores', nationalSubjectScores);
    const eligibleMajors = pilihGejala(...nationalSubjectScores);

    console.log('National Subject Scores:', nationalSubjectScores);

    if (eligibleMajors.length === 0) {
      console.log('No eligible majors found.');
    } else {
      console.log('Eligible Majors:', eligibleMajors);
      const recommendation = `Rekomendasi: Diagnosa penyakit ${eligibleMajors[0]}`;
      console.log(recommendation);

      this.setState({ recommendation }); // Menyimpan rekomendasi di dalam state
    }

    this.handleClose();
  }

  render() {
    return (
    <>
      <Button variant="primary" onClick={() => {
        this.props.calculate();
        this.handleShow();
      }}>
        Submit
      </Button>
  
      <Modal show={this.state.show} onHide={this.handleClose} animation={false}>
        <Modal.Header>
          <Modal.Title>Diagnosa Sementara Penyakit Gusi</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h3>{this.props.recommendations.recommendation}</h3>
          <h3>{this.props.recommendations.recommendation2}</h3>
          <h3>{this.props.recommendations.recommendation3}</h3>
        </Modal.Body> {/* Menggunakan state untuk menampilkan rekomendasi */}
        <Modal.Footer>
          <Button variant="secondary" onClick={this.handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
    )
  }
}

export default App;