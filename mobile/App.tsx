import { useState } from 'react';
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const roles = {
  student: {
    label: 'Школьник',
    description: 'Домашние задания и план дня',
    title: 'Мой день',
    items: [
      { title: '16:30 · Математика', detail: 'Повторить сложение дробей' },
      { title: '17:00 · Русский язык', detail: 'Проверить безударные гласные' },
      { title: '18:00 · Тренировка', detail: 'Собрать спортивную форму' },
    ],
  },
  parent: {
    label: 'Родитель',
    description: 'План ребёнка и учебные цели',
    title: 'Семейный план',
    items: [
      { title: 'Сегодня по плану', detail: 'Два задания и тренировка в 18:00' },
      { title: 'Мини-тест', detail: 'Суббота · Сложение дробей' },
      { title: 'Маршрут к призу', detail: 'Пройдено 2 из 6 этапов' },
    ],
  },
} as const;

type Role = keyof typeof roles;
const roleOptions: Role[] = ['student', 'parent'];

export default function App() {
  const [role, setRole] = useState<Role | null>(null);
  const dashboard = role === null ? null : roles[role];

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar barStyle="dark-content" />
        <ScrollView contentContainerStyle={styles.content}>
          {dashboard ? (
            <>
              <Pressable accessibilityRole="button" onPress={() => setRole(null)} style={styles.back}>
                <Text style={styles.link}>‹  Выбрать роль</Text>
              </Pressable>
              <Text accessibilityRole="header" style={styles.heading}>{dashboard.title}</Text>
              <Text style={styles.description}>Пример для 5 класса</Text>
              <View style={styles.cards}>
                {dashboard.items.map(item => (
                  <View key={item.title} style={styles.card}>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                    <Text style={styles.description}>{item.detail}</Text>
                  </View>
                ))}
              </View>
            </>
          ) : (
            <>
              <Text accessibilityRole="header" style={styles.heading}>Уруй.Учёба</Text>
              <Text style={styles.description}>Выберите, как вы будете пользоваться приложением.</Text>
              <View style={styles.cards}>
                {roleOptions.map(option => (
                  <Pressable
                    accessibilityRole="button"
                    key={option}
                    onPress={() => setRole(option)}
                    style={({ pressed }) => [styles.card, pressed && styles.pressed]}
                  >
                    <View style={styles.cardText}>
                      <Text style={styles.cardTitle}>{roles[option].label}</Text>
                      <Text style={styles.description}>{roles[option].description}</Text>
                    </View>
                    <Text accessible={false} style={styles.arrow}>›</Text>
                  </Pressable>
                ))}
              </View>
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f4f3ea' },
  content: { paddingHorizontal: 24, paddingTop: 32, paddingBottom: 32, gap: 12 },
  heading: { color: '#173a32', fontSize: 40, fontWeight: '700' },
  description: { color: '#4e655d', fontSize: 16, lineHeight: 23 },
  cards: { gap: 12, marginTop: 20 },
  card: {
    backgroundColor: '#fffefa',
    borderColor: '#d9e3da',
    borderRadius: 22,
    borderWidth: 1,
    gap: 6,
    padding: 18,
  },
  cardText: { paddingRight: 30, gap: 6 },
  cardTitle: { color: '#173a32', fontSize: 19, fontWeight: '600' },
  arrow: { position: 'absolute', right: 18, top: 16, color: '#246957', fontSize: 28 },
  pressed: { backgroundColor: '#deede1' },
  back: { alignSelf: 'flex-start', justifyContent: 'center', minHeight: 44 },
  link: { color: '#246957', fontSize: 16, fontWeight: '600' },
});
