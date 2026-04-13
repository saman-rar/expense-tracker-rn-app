import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import RecentExpensesScreen from './screens/RecentExpensesScreen';
import AllExpencesScreen from './screens/AllExpencesScreen';
import { SafeAreaView } from 'react-native-safe-area-context';
import ManageExpensesScreen from './screens/ManageExpensesScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GlobalStyles } from './constants/styles';
import { I18nManager } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import * as Font from 'expo-font';
import IconButton from './components/ui/IconButton';
import ExpensesContextProvider from './store/expenses-context';
import 'react-native-get-random-values';
import changeNavigationBarColor from 'react-native-navigation-bar-color';

const BottomTabs = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const BottomTabsNavigator = () => {
  return (
    <BottomTabs.Navigator
      screenOptions={({ navigation }) => ({
        headerStyle: {
          backgroundColor: GlobalStyles.colors.primary500,
        },
        headerTintColor: 'white',
        tabBarStyle: {
          backgroundColor: GlobalStyles.colors.primary500,
        },
        tabBarActiveTintColor: GlobalStyles.colors.accent500,
        headerRight: ({ tintColor }) => (
          <IconButton
            icon='add-circle'
            size={32}
            color={tintColor}
            onPress={() => navigation.navigate('ManageExpeense')}
          />
        ),
      })}
    >
      <BottomTabs.Screen
        name='RecentsExpenses'
        component={RecentExpensesScreen}
        options={{
          title: 'پرداخت‌های اخیر',
          headerTitleStyle: {
            fontFamily: 'BYekan',
          },
          tabBarLabel: 'تازه‌ها',
          tabBarLabelStyle: {
            fontFamily: 'BYekan',
          },
          tabBarIcon: ({ color, size }) => (
            <Ionicons name='hourglass' color={color} size={size} />
          ),
        }}
      />
      <BottomTabs.Screen
        name='AllExpenses'
        component={AllExpencesScreen}
        options={{
          title: 'همه پرداخت‌ها',
          headerTitleStyle: {
            fontFamily: 'BYekan',
          },
          tabBarLabel: 'همه',
          tabBarLabelStyle: {
            fontFamily: 'BYekan',
          },
          tabBarIcon: ({ color, size }) => (
            <Ionicons name='calendar' color={color} size={size} />
          ),
        }}
      />
    </BottomTabs.Navigator>
  );
};

const StackNavigator = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar
        backgroundColor={GlobalStyles.colors.primary500}
        style='light'
      />
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: GlobalStyles.colors.primary500 },
          headerTintColor: 'white',
          contentStyle: {
            backgroundColor: GlobalStyles.colors.primary800,
          },
        }}
      >
        <Stack.Screen
          name='ExpensesOverview'
          component={BottomTabsNavigator}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name='ManageExpeense'
          component={ManageExpensesScreen}
          options={{
            presentation: 'modal',
            animation: 'fade_from_bottom',
          }}
        />
      </Stack.Navigator>
    </SafeAreaView>
  );
};

export default function App() {
  const [isFontsLoaded, setIsFontsLoaded] = useState(false);

  // changeNavigationBarColor('#ccc');

  useEffect(() => {
    const loadFonts = async () => {
      try {
        await Font.loadAsync({
          BYekan: require('./assets/fonts/B Yekan.ttf'),
        });
      } catch (error) {
        console.log('Error loading font', error);
      } finally {
        setIsFontsLoaded(true);
      }
    };
    loadFonts();
  }, []);

  I18nManager.allowRTL(true);
  I18nManager.forceRTL(true);

  return (
    <>
      <StatusBar style='light' />
      <ExpensesContextProvider>
        <NavigationContainer direction='rtl'>
          <StackNavigator />
        </NavigationContainer>
      </ExpensesContextProvider>
    </>
  );
}
