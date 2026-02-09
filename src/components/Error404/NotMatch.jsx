import errImg from "/public/404_page_cover.jpg";
function NotMatch() {
  return (
    <>
      <div className=" w-full flex justify-center">
        <img src={errImg} alt="error 404 page not found " />
      </div>
    </>
  );
}

export default NotMatch;
