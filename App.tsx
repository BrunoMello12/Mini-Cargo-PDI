import React, { useMemo, useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StatusBar, Text, View } from 'react-native';

import { checklistItems, studyHighlights, summaryCards, trips } from './src/data/mockData';
import styles from './src/app.styles';
import { palette } from './src/theme';
import { ChecklistItem, Trip } from './src/types';

type TabKey = 'home' | 'trips' | 'checklist' | 'about';

function App(): React.JSX.Element {
  const [started, setStarted] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [selectedTripId, setSelectedTripId] = useState(trips[0].id);
  const [checklist, setChecklist] = useState<ChecklistItem[]>(checklistItems);

  const selectedTrip = useMemo(
    () => trips.find(trip => trip.id === selectedTripId) ?? trips[0],
    [selectedTripId],
  );

  const checklistProgress = useMemo(() => {
    const doneItems = checklist.filter(item => item.done).length;
    return Math.round((doneItems / checklist.length) * 100);
  }, [checklist]);

  const toggleChecklistItem = (itemId: string) => {
    setChecklist(current =>
      current.map(item =>
        item.id === itemId ? { ...item, done: !item.done } : item,
      ),
    );
  };

  if (!started) {
    return (
      <SafeAreaView style={styles.loginSafeArea}>
        <StatusBar barStyle="light-content" backgroundColor={palette.ink} />
        <ScrollView contentContainerStyle={styles.loginScroll}>
          <View style={styles.heroPanel}>
            <View style={styles.heroGlowLarge} />
            <View style={styles.heroGlowSmall} />
            <Text style={styles.kicker}>Mini Cargo PDI</Text>
            <Text style={styles.heroTitle}>Uma demo enxuta para mostrar estudo em React Native.</Text>
            <Text style={styles.heroText}>
              Projeto separado do app oficial, inspirado no contexto de operacao do cargo mobile.
            </Text>
            <View style={styles.heroStatsRow}>
              <MetricPill label="Modo" value="Demo offline" />
              <MetricPill label="Foco" value="APK + UX" />
            </View>
            <View style={styles.previewCard}>
              <Text style={styles.previewLabel}>Fluxo que sera mostrado</Text>
              <Text style={styles.previewTitle}>Login, dashboard, viagens e checklist operacional</Text>
              <Text style={styles.previewText}>
                O objetivo e provar estudo pratico de componentes, estado, estilizacao e fluxo mobile.
              </Text>
            </View>
            <PrimaryButton label="Entrar na demonstracao" onPress={() => setStarted(true)} />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.appSafeArea}>
      <StatusBar barStyle="light-content" backgroundColor={palette.ink} />
      <View style={styles.appShell}>
        <View style={styles.topHeader}>
          <View>
            <Text style={styles.headerEyebrow}>Projeto de estudo</Text>
            <Text style={styles.headerTitle}>Mini Cargo</Text>
          </View>
          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>React Native</Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.contentContainer}>
          {activeTab === 'home' && (
            <HomeTab
              selectedTrip={selectedTrip}
              checklistProgress={checklistProgress}
              onOpenTrips={() => setActiveTab('trips')}
              onOpenChecklist={() => setActiveTab('checklist')}
            />
          )}
          {activeTab === 'trips' && (
            <TripsTab
              selectedTrip={selectedTrip}
              selectedTripId={selectedTripId}
              onSelectTrip={setSelectedTripId}
            />
          )}
          {activeTab === 'checklist' && (
            <ChecklistTab
              checklist={checklist}
              progress={checklistProgress}
              onToggleItem={toggleChecklistItem}
            />
          )}
          {activeTab === 'about' && <AboutTab />}
        </ScrollView>

        <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} />
      </View>
    </SafeAreaView>
  );
}

type HomeTabProps = {
  selectedTrip: Trip;
  checklistProgress: number;
  onOpenTrips: () => void;
  onOpenChecklist: () => void;
};

function HomeTab({ selectedTrip, checklistProgress, onOpenTrips, onOpenChecklist }: HomeTabProps) {
  return (
    <>
      <View style={styles.spotlightCard}>
        <Text style={styles.spotlightKicker}>Painel do coordenador</Text>
        <Text style={styles.spotlightTitle}>Visao rapida da operacao em um app simples e demonstravel.</Text>
        <Text style={styles.spotlightText}>
          O app simula um pequeno cockpit mobile para acompanhar fretes, status da carga e etapas da jornada.
        </Text>
      </View>

      <View style={styles.summaryRow}>
        {summaryCards.map(card => (
          <View key={card.id} style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>{card.label}</Text>
            <Text style={styles.summaryValue}>{card.value}</Text>
            <Text style={styles.summaryNote}>{card.note}</Text>
          </View>
        ))}
      </View>

      <SectionTitle title="Viagem em destaque" actionLabel="Ver viagens" onPress={onOpenTrips} />
      <TripHero trip={selectedTrip} />

      <SectionTitle title="Acoes rapidas" actionLabel="Checklist" onPress={onOpenChecklist} />
      <View style={styles.quickActionsRow}>
        <ActionCard
          title="Checklist"
          body={`Progresso atual: ${checklistProgress}% concluido`}
          accent={palette.mint}
          onPress={onOpenChecklist}
        />
        <ActionCard
          title="Fretes"
          body="Abra as viagens mockadas e navegue pelo detalhe operacional"
          accent={palette.coral}
          onPress={onOpenTrips}
        />
      </View>
    </>
  );
}

type TripsTabProps = {
  selectedTrip: Trip;
  selectedTripId: string;
  onSelectTrip: (tripId: string) => void;
};

function TripsTab({ selectedTrip, selectedTripId, onSelectTrip }: TripsTabProps) {
  return (
    <>
      <SectionTitle title="Fretes mockados" helper="Cada card representa uma viagem demonstrativa do mini app." />
      {trips.map(trip => (
        <Pressable
          key={trip.id}
          onPress={() => onSelectTrip(trip.id)}
          style={[styles.tripListCard, selectedTripId === trip.id && styles.tripListCardActive]}>
          <View style={styles.tripListHeader}>
            <Text style={styles.tripCode}>{trip.code}</Text>
            <StatusChip label={trip.status} />
          </View>
          <Text style={styles.tripRoute}>{trip.origin}{' -> '}{trip.destination}</Text>
          <Text style={styles.tripMeta}>{trip.driver} | {trip.cargo}</Text>
          <View style={styles.tripStatsRow}>
            <MiniStat label="ETA" value={trip.eta} />
            <MiniStat label="Valor" value={trip.value} />
            <MiniStat label="Placa" value={trip.plate} />
          </View>
          <ProgressBar value={trip.progress} />
        </Pressable>
      ))}

      <SectionTitle title="Detalhe da viagem" helper="Fluxo pensado para mostrar uma tela mobile mais rica na demonstracao." />
      <TripDetail trip={selectedTrip} />
    </>
  );
}

function ChecklistTab({
  checklist,
  progress,
  onToggleItem,
}: {
  checklist: ChecklistItem[];
  progress: number;
  onToggleItem: (itemId: string) => void;
}) {
  return (
    <>
      <View style={styles.checklistHero}>
        <Text style={styles.checklistHeroKicker}>Preparacao de saida</Text>
        <Text style={styles.checklistHeroTitle}>Checklist interativo para estudar estado e atualizacao de UI.</Text>
        <ProgressBar value={progress} accent={palette.mint} />
        <Text style={styles.checklistHeroProgress}>{progress}% do processo concluido</Text>
      </View>

      {checklist.map(item => (
        <Pressable key={item.id} onPress={() => onToggleItem(item.id)} style={styles.checklistCard}>
          <View style={[styles.checkIcon, item.done && styles.checkIconDone]}>
            <Text style={[styles.checkIconText, item.done && styles.checkIconTextDone]}>
              {item.done ? 'OK' : '--'}
            </Text>
          </View>
          <View style={styles.checklistContent}>
            <Text style={styles.checklistCategory}>{item.category}</Text>
            <Text style={styles.checklistTitle}>{item.title}</Text>
            <Text style={styles.checklistDetail}>{item.detail}</Text>
          </View>
        </Pressable>
      ))}
    </>
  );
}

function AboutTab() {
  return (
    <>
      <SectionTitle title="Resumo para o PDI" helper="Use esta tela para contextualizar o estudo quando for apresentar o APK." />
      <View style={styles.aboutCard}>
        <Text style={styles.aboutTitle}>O que este mini projeto demonstra</Text>
        {studyHighlights.map(highlight => (
          <View key={highlight} style={styles.aboutItem}>
            <View style={styles.aboutBullet} />
            <Text style={styles.aboutText}>{highlight}</Text>
          </View>
        ))}
      </View>

      <View style={styles.stackCard}>
        <Text style={styles.stackTitle}>Stack escolhida</Text>
        <Text style={styles.stackText}>React Native CLI + TypeScript + dados mockados locais.</Text>
        <Text style={styles.stackText}>Sem dependencias extras de navegacao para manter a demo simples, clara e facil de instalar.</Text>
      </View>
    </>
  );
}
function TripHero({ trip }: { trip: Trip }) {
  return (
    <View style={styles.tripHeroCard}>
      <View style={styles.tripHeroTopRow}>
        <View>
          <Text style={styles.tripHeroCode}>{trip.code}</Text>
          <Text style={styles.tripHeroRoute}>{trip.origin}{' -> '}{trip.destination}</Text>
        </View>
        <StatusChip label={trip.status} />
      </View>
      <Text style={styles.tripHeroCargo}>{trip.cargo}</Text>
      <View style={styles.tripStatsRow}>
        <MiniStat label="Motorista" value={trip.driver} />
        <MiniStat label="ETA" value={trip.eta} />
      </View>
      <ProgressBar value={trip.progress} />
      <Text style={styles.tripHeroFooter}>{trip.progress}% da viagem concluida</Text>
    </View>
  );
}

function TripDetail({ trip }: { trip: Trip }) {
  return (
    <View style={styles.detailCard}>
      <View style={styles.detailHeader}>
        <Text style={styles.detailTitle}>Linha do tempo</Text>
        <Text style={styles.detailSubtitle}>{trip.distanceKm} km restantes</Text>
      </View>
      {trip.stops.map((stop, index) => (
        <View key={stop.id} style={styles.stopRow}>
          <View style={styles.stopRail}>
            <View
              style={[
                styles.stopDot,
                stop.status === 'done' && styles.stopDotDone,
                stop.status === 'current' && styles.stopDotCurrent,
              ]}
            />
            {index < trip.stops.length - 1 ? <View style={styles.stopLine} /> : null}
          </View>
          <View style={styles.stopContent}>
            <Text style={styles.stopLabel}>{stop.label}</Text>
            <Text style={styles.stopMeta}>{stop.city} | {stop.time}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function BottomNav({ activeTab, onChangeTab }: { activeTab: TabKey; onChangeTab: (tab: TabKey) => void }) {
  const items: Array<{ key: TabKey; label: string }> = [
    { key: 'home', label: 'Inicio' },
    { key: 'trips', label: 'Viagens' },
    { key: 'checklist', label: 'Checklist' },
    { key: 'about', label: 'PDI' },
  ];

  return (
    <View style={styles.bottomNav}>
      {items.map(item => {
        const active = item.key === activeTab;
        return (
          <Pressable
            key={item.key}
            onPress={() => onChangeTab(item.key)}
            style={[styles.navItem, active && styles.navItemActive]}>
            <Text style={[styles.navLabel, active && styles.navLabelActive]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function MetricPill({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metricPill}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>
  );
}

function PrimaryButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.primaryButton}>
      <Text style={styles.primaryButtonText}>{label}</Text>
    </Pressable>
  );
}

function SectionTitle({
  title,
  helper,
  actionLabel,
  onPress,
}: {
  title: string;
  helper?: string;
  actionLabel?: string;
  onPress?: () => void;
}) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionHeaderTextBlock}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {helper ? <Text style={styles.sectionHelper}>{helper}</Text> : null}
      </View>
      {actionLabel && onPress ? (
        <Pressable onPress={onPress}>
          <Text style={styles.sectionAction}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

function ActionCard({
  title,
  body,
  accent,
  onPress,
}: {
  title: string;
  body: string;
  accent: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.actionCard}>
      <View style={[styles.actionAccent, { backgroundColor: accent }]} />
      <Text style={styles.actionTitle}>{title}</Text>
      <Text style={styles.actionBody}>{body}</Text>
    </Pressable>
  );
}

function StatusChip({ label }: { label: Trip['status'] }) {
  const chipStyle =
    label === 'Em rota'
      ? styles.statusChipSky
      : label === 'Aguardando carga'
        ? styles.statusChipGold
        : styles.statusChipMint;

  return (
    <View style={[styles.statusChip, chipStyle]}>
      <Text style={styles.statusChipText}>{label}</Text>
    </View>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.miniStat}>
      <Text style={styles.miniStatLabel}>{label}</Text>
      <Text style={styles.miniStatValue}>{value}</Text>
    </View>
  );
}

function ProgressBar({ value, accent = palette.skyStrong }: { value: number; accent?: string }) {
  return (
    <View style={styles.progressTrack}>
      <View style={[styles.progressFill, { width: `${value}%`, backgroundColor: accent }]} />
    </View>
  );
}

export default App;
