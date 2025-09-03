import { useState } from 'react';
import { Button, Modal, View } from 'react-native';
import { SystemBars } from 'react-native-edge-to-edge';

function App() {
  const [visible, setVisible] = useState(false);

  return (
    <View
      style={{
        backgroundColor: 'black',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <SystemBars style="light" />
      <Button title="Show modal" onPress={() => setVisible(true)} />
      <Modal
        navigationBarTranslucent
        statusBarTranslucent
        visible={visible}
        onRequestClose={() => setVisible(false)}
        animationType="slide"
        onDismiss={() => setVisible(false)}
      >
        <SystemBars style="dark" />
      </Modal>
    </View>
  );
}

export default App;
