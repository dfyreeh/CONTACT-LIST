import "./NotFound.css";
import Lottie from "react-lottie";
import icon from "../../assets/icon.json";
export default function NotFound() {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: icon,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  return (
    <div className="container">
      <div className="containerImgError">
        <Lottie options={defaultOptions} />
      </div>
    </div>
  );
}
