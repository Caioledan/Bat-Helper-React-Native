import { Image, View } from "react-native";
import batLogo from "../../assets/images/The-Batman-Logo-PNG-Picture.png"

import { styles } from "./styles";


export default function Home() {


  return (
    <View style={styles.container}>
      <Image source={batLogo} style={styles.image} />
    </View>
  );
}
