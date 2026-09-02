import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import AppBar from './components/AppBar';
import RepositoryList from './components/RepositoryList';
import theme from './theme';

const Main = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.appBarBackground} />
      <AppBar />
      <RepositoryList />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.mainBackground,
  },
});

export default Main;
