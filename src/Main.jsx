import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import RepositoryList from './components/RepositoryList';

const Main = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <RepositoryList />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    paddingTop: 8,
  },
});

export default Main;
