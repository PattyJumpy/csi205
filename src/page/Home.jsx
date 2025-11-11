import profile from '../assets/img/spu.png';

const Home = () => {

  return (
    <div className="d-flex flex-column align-items-center justify-content-center p-3 "
      style={{ height: '400px' }}
    >
      <div className="my-3 ">
        <img
          src={profile}
          alt="Profile"
          className="rounded-circle"
          style={{ width: '200px', height: '200px', objectFit: 'cover' }}
        />
      </div>


      <div className="text-center m-3 fs-4 ">
        <p className="mb-0">  
          ชื่อ : ภาณุภัทท์ นามสกุล : นันทวรรณกร
        </p>
        <p className="mb-0">
          รหัสนักศึกษา : 67152027
        </p>
        <p className="mb-0">
          คณะเทคโนโลยีสารสนเทศ <br />
          สาขาวิชาวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์ 
        </p>
        <p className="mb-0">
          มหาวิทยาลัยศรีปทุม
        </p>
      </div>
    </div>
  );
}

export default Home;