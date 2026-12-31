// Concept Clusters — puzzle registry
// Generated from the original puzzles.js by split_puzzles.py.
// Import and array order preserve the original puzzle order.
//
// Node tools, validation, and CI import this file eagerly as PUZZLES.
// The player uses puzzles/manifest.js + lazy import() instead — rebuild
// the manifest after registry edits: npm run puzzles:build-manifest

import energyFlow from "./science/energy-flow.js";
import mathFoundations from "./math/math-foundations.js";
import statesOfMatter from "./science/states-of-matter.js";
import democracyHistory from "./history-society/democracy-history.js";
import sentenceStructure from "./language-arts/sentence-structure.js";
import bodySystems from "./science/body-systems.js";
import algebraBasics from "./math/algebra-basics.js";
import dataProbability from "./math/data-probability.js";
import ancientCivilizations from "./history-society/ancient-civilizations.js";
import economicSystems from "./history-society/economic-systems.js";
import literaryDevices from "./language-arts/literary-devices.js";
import poeticForms from "./language-arts/poetic-forms.js";
import authoritarianRegimes from "./history-society/authoritarian-regimes.js";
import psychologySchools from "./psychology/psychology-schools.js";
import sociologyParadigms from "./sociology/sociology-paradigms.js";
import epistemologySchools from "./philosophy/epistemology-schools.js";
import fundamentalForces from "./science/fundamental-forces.js";
import philosophyBranches from "./philosophy/philosophy-branches.js";
import revolutionsModernWorld from "./history-society/revolutions-modern-world.js";
import mediaLiteracy from "./media-information-literacy/media-literacy.js";
import socialMediaHygeine from "./media-information-literacy/social-media-hygiene.js";
import quotationsAndAttribution from "./media-information-literacy/quotations-and-attribution.js";
import imagesOutOfContext from "./media-information-literacy/images-out-of-context.js";
import aiGeneratedSyntheticMedia from "./media-information-literacy/ai-generated-synthetic-media.js";
import breathingGasExchange from "./physiology-medicine/breathing-gas-exchange.js";
import howTheHeartPumps from "./physiology-medicine/how-the-heart-pumps.js";
import integumentarySystem from "./physiology-medicine/integumentary-system.js";
import maintainingHomeostasis from "./physiology-medicine/maintaining-homeostasis.js";
import interpretingAText from "./humanities/interpreting-a-text.js";
import readingAPainting from "./humanities/reading-a-painting.js";
import mythRitualAndSymbol from "./humanities/myth-ritual-and-symbol.js";
import lacansThreeRegisters from "./psychology/lacans-three-registers.js";
import climateAndLivelihoods from "./geography/climate-and-livelihoods.js";
import riverBasinsAndHumanLife from "./geography/river-basins-and-human-life.js";
import evidenceAndInferenceAcrossDisciplines from "./media-information-literacy/evidence-and-inference-across-disciplines.js";
import revolutionsAsAProcess from "./history-society/revolutions-as-a-process.js";
import signalsAndRegulationInTheBody from "./physiology-medicine/signals-and-regulation-in-the-body.js";
import performanceCreatesMeaning from "./humanities/performance-creates-meaning.js";
import theWebCanon from "./computer-science/the-web-canon.js";
import theWebsBargain from "./computer-science/the-webs-bargain.js";
import theProgrammersBargain from "./computer-science/the-programmers-bargain.js";
import languageDesignChoices from "./computer-science/language-design-choices.js";
import researchLanguagesAndFutureDirections from "./computer-science/research-languages-and-future-directions.js";
import fromResearchLanguageToProduction from "./computer-science/from-research-language-to-production.js";
import designingForProgrammerErgonomics from "./computer-science/designing-for-programmer-ergonomics.js";
import whereFailuresStop from "./computer-science/where-failures-stop.js";
import learningFromExamples from "./computer-science/learning-from-examples.js";
import neuralNetworksLayerByLayer from "./computer-science/neural-networks-layer-by-layer.js";
import howLanguageModelsGenerateText from "./computer-science/how-language-models-generate-text.js";
import choiceUnderInfluence from "./computer-science/choice-under-influence.js";
import theHiddenTransaction from "./computer-science/the-hidden-transaction.js";
import manufacturedPressure from "./computer-science/manufactured-pressure.js";
import controlAndExit from "./computer-science/control-and-exit.js";
import afterTheClick from "./computer-science/after-the-click.js";
import whenManipulationBecomesNormal from "./business-organizations/when-manipulation-becomes-normal.js";
import restoringHonestChoice from "./business-organizations/restoring-honest-choice.js";
import whenSystemsStopSeeingPeople from "./history-society/when-systems-stop-seeing-people.js";
import distortionAndMagnification from "./sociology/distortion-and-magnification.js";
import restorativePatterns from "./humanities/restorative-patterns.js";
import fromPersonToObject from "./humanities/from-person-to-object.js";
import whenCorrectionFails from "./history-society/when-correction-fails.js";
import moralDisengagementAndMoralInversion from "./psychology/moral-disengagement-and-moral-inversion.js";
import closingTheLoop from "./engineering/closing-the-loop.js";
import circuitTheoryBasics from "./engineering/circuit-theory-basics.js";
import microcontrollerFamilies from "./engineering/microcontroller-families.js";
import microcontrollerApplications from "./engineering/microcontroller-applications.js";
import whatPublicHealthDoes from "./public-health/what-public-health-does.js";
import fromEvidenceToAction from "./public-health/from-evidence-to-action.js";
import whatSurvivedTheRecord from "./media-information-literacy/what-survived-the-record.js";
import countedAndModeled from "./media-information-literacy/counted-and-modeled.js";
import beforeItCrosses from "./science/before-it-crosses.js";
import buildingAtomsAndIons from "./chemistry/building-atoms-and-ions.js";
import whyAtomsBond from "./chemistry/why-atoms-bond.js";
import readingChemicalReactions from "./chemistry/reading-chemical-reactions.js";
import energyRateAndEquilibrium from "./chemistry/energy-rate-and-equilibrium.js";
import insideTheCell from "./biology/inside-the-cell.js";
import cellDivisionAndInheritance from "./biology/cell-division-and-inheritance.js";
import howPopulationsEvolve from "./biology/how-populations-evolve.js";
import fromDnaToGeneExpression from "./biology/from-dna-to-gene-expression.js";
import fromReadsToAGenome from "./biology/from-reads-to-a-genome.js";
import readingGeneticVariation from "./biology/reading-genetic-variation.js";
import whenBiologyBecomesData from "./biology/when-biology-becomes-data.js";
import aligningBiologicalSequences from "./computer-science/aligning-biological-sequences.js";
import reproducibleBioinformaticsWorkflows from "./computer-science/reproducible-bioinformatics-workflows.js";

import howAPictureDirectsTheEye from "./art/how-a-picture-directs-the-eye.js";
import theWorkOfColor from "./art/the-work-of-color.js";
import whyArtChangesWhatItSees from "./art/why-art-changes-what-it-sees.js";
import whereMeaningComesFrom from "./art/where-meaning-comes-from.js";
import whatATestResultMeans from "./public-health/what-a-test-result-means.js";
import filmClassics from "./trivia/film-classics.js";
import televisionLandmarks from "./trivia/television-landmarks.js";
import popularMusicMilestones from "./trivia/popular-music-milestones.js";
import videoGameHistory from "./trivia/video-game-history.js";
import musicTheoryBasics from "./music/music-theory-basics.js";
import filmTheoryBasics from "./film/film-theory-basics.js";
import dataScienceBasics from "./data-science/data-science-basics.js";
import gameTheoryBasics from "./math/game-theory-basics.js";
import finiteAndInfiniteGames from "./philosophy/finite-and-infinite-games.js";
import evolutionOfCooperation from "./economics/evolution-of-cooperation.js";
import howCouplesGetStuck from "./psychology/how-couples-get-stuck.js";
import governingTheCommons from "./economics/governing-the-commons.js";
import waysOutOfAConflict from "./psychology/ways-out-of-a-conflict.js";
import classicalNarrativeArchitecture from "./literary-theory-poetics/classical-narrative-architecture.js";
import theBirthOfTheDrive from "./psychology/the-birth-of-the-drive.js";
import confrontingTheShadow from "./psychology/confronting-the-shadow.js";
import modelsOfTheDividedMind from "./psychology/models-of-the-divided-mind.js";
import theManufacturedDesire from "./philosophy/the-manufactured-desire.js";
import solidarityInBrokenness from "./philosophy/solidarity-in-brokenness.js";
import exitVoiceAndLoyalty from "./economics/exit-voice-and-loyalty.js";
import whyLeavingIsntFree from "./economics/why-leaving-isnt-free.js";
import whatGetsSaidInTheOpen from "./sociology/what-gets-said-in-the-open.js";
import whatGetsSaidOffstage from "./sociology/what-gets-said-offstage.js";
import designedNotToChoose from "./psychology/designed-not-to-choose.js";
import soundDesignInFilm from "./film/sound-design-in-film.js";
import filmMovements from "./film/film-movements.js";
import genreAndSpectatorship from "./film/genre-and-spectatorship.js";
import theGroupsOtherTask from "./business-organizations/the-groups-other-task.js";
import theUsesOfHierarchy from "./business-organizations/the-uses-of-hierarchy.js";
import whenTheStructureStopsHolding from "./business-organizations/when-the-structure-stops-holding.js";
import takingOffTheEngineeringHat from "./business-organizations/taking-off-the-engineering-hat.js";
import theLeaderWrittenLarge from "./business-organizations/the-leader-written-large.js";
import diatonicModes from "./music/diatonic-modes.js";
import powerAuthorityAndTheState from "./political-science/power-authority-and-the-state.js";
import separationOfPowersAndFederalism from "./political-science/separation-of-powers-and-federalism.js";
import powerOverPowerTo from "./political-science/power-over-power-to.js";
import whenAttentionIsntAChoice from "./psychology/when-attention-isnt-a-choice.js";
import flowAndTheAutotelicSelf from "./psychology/flow-and-the-autotelic-self.js";
import theEvolutionaryUsesOfPlay from "./anthropology/the-evolutionary-uses-of-play.js";
import trueSelfFalseSelf from "./psychology/true-self-false-self.js";
import freedomFromFreedomTo from "./political-science/freedom-from-freedom-to.js";
import doseOfReality from "./trivia/dose-of-reality.js";
import powerAndViolence from "./political-science/power-and-violence.js";
import hegemonyAndConsent from "./political-science/hegemony-and-consent.js";
import threeFacesOfPower from "./political-science/three-faces-of-power.js";
import theScaffoldAndTheTimetable from "./political-science/the-scaffold-and-the-timetable.js";
import powerWithoutACenter from "./political-science/power-without-a-center.js";
import theQuietRebellion from "./political-science/the-quiet-rebellion.js";
import higherLaw from "./political-science/higher-law.js";
import twoImprisonments from "./political-science/two-imprisonments.js";
import outOfTheSpotlight from "./political-science/out-of-the-spotlight.js";
import theReconversion from "./political-science/the-reconversion.js";
import aRadicalRevolutionOfValues from "./political-science/a-radical-revolution-of-values.js";
import theMilitaryIndustrialComplex from "./political-science/the-military-industrial-complex.js";
import achillesInVietnam from "./psychology/achilles-in-vietnam.js";
import onKilling from "./psychology/on-killing.js";
import warIsAForceThatGivesUsMeaning from "./history-society/war-is-a-force-that-gives-us-meaning.js";
import theLiteratureOfRefusal from "./history-society/the-literature-of-refusal.js";
import excusableNotJustifiable from "./political-science/excusable-not-justifiable.js";
import theHobbesianImperative from "./political-science/the-hobbesian-imperative.js";
import theCivilizingMission from "./political-science/the-civilizing-mission.js";
import manufacturingConsent from "./media-information-literacy/manufacturing-consent.js";
import erosionOfTheFloor from "./political-science/erosion-of-the-floor.js";
import humanOutOfTheLoop from "./political-science/human-out-of-the-loop.js";
import witnessWithoutASword from "./political-science/witness-without-a-sword.js";
import howToSellAGenocide from "./media-information-literacy/how-to-sell-a-genocide.js";
import gettingInsideTheRoom from "./political-science/getting-inside-the-room.js";
import theLongGame from "./political-science/the-long-game.js";
import asymmetricRemoteWarfare from "./political-science/asymmetric-remote-warfare.js";
import goldenShields from "./political-science/golden-shields.js";
import asSoonAsMadeReady from "./political-science/as-soon-as-made-ready.js";
import beyondTheMandate from "./political-science/beyond-the-mandate.js";
import safeLegalEthicalEffective from "./political-science/safe-legal-ethical-effective.js";
import acidsBasesAndPh from "./chemistry/acids-bases-and-ph.js";
import operationalAmplifiers from "./engineering/operational-amplifiers.js";
import reciprocityAndKinshipDistance from "./anthropology/reciprocity-and-kinship-distance.js";
import rhetoricalAppeals from "./language-arts/rhetorical-appeals.js";
import continuityEditing from "./film/continuity-editing.js";
import meterGroupingAndDivision from "./music/meter-grouping-and-division.js";
import howLightMakesForm from "./art/how-light-makes-form.js";
import storyAndDiscourse from "./literary-theory-poetics/story-and-discourse.js";
import howTheKidneyFormsUrine from "./physiology-medicine/how-the-kidney-forms-urine.js";
import plateBoundaryLandforms from "./science/plate-boundary-landforms.js";
import whatTheCameraKnows from "./film/what-the-camera-knows.js";
import intermolecularForcesAndProperties from "./chemistry/intermolecular-forces-and-properties.js";
import theGrammarOfGenocide from "./political-science/the-grammar-of-genocide.js";
import deterrenceByPresence from "./political-science/deterrence-by-presence.js";
import theoriesOfTheSublime from "./literary-theory-poetics/theories-of-the-sublime.js";
import howArtRepresentsSpace from "./art/how-art-represents-space.js";
import ritesOfPassage from "./anthropology/rites-of-passage.js";
import matterWavesAndQuantumOutcomes from "./physics/matter-waves-and-quantum-outcomes.js";
import lightWaveAndParticleEvidence from "./physics/light-wave-and-particle-evidence.js";
import fromFeaturesToMetabolicMeaning from "./biology/from-features-to-metabolic-meaning.js";
import measuringTheMetabolome from "./biology/measuring-the-metabolome.js";
import proteomicsFromPeptidesToProteoforms from "./biology/proteomics-from-peptides-to-proteoforms.js";
import epigenomics from "./biology/epigenomics.js";
import consonance from "./music/consonance.js";
import dissonanceAndItsTreatment from "./music/dissonance-and-its-treatment.js";
import accretiveHealthScandal from "./bioethics/accretive-health-scandal.js";
import theManufactureOfCompliance from "./psychology/the-manufacture-of-compliance.js";
import architectureCarvingEnclosure from "./architecture/architecture-carving-enclosure.js";
import architectureMovingThroughLight from "./architecture/architecture-moving-through-light.js";
import gandhisTruth from "./political-science/gandhis-truth.js";
import legibleEarly from "./political-science/legible-early.js";
import lymphaticSystem from "./physiology-medicine/lymphatic-system.js";
import malignantAggression from "./political-science/malignant-aggression.js";
import muscularSystem from "./physiology-medicine/muscular-system.js";
import oathBetrayed from "./bioethics/oath-betrayed.js";
import reproductiveHormones from "./physiology-medicine/reproductive-hormones.js";
import senseAndReference from "./linguistics/sense-and-reference.js";
import theCapacityToHarm from "./psychology/the-capacity-to-harm.js";
import theNaziDoctors from "./psychology/the-nazi-doctors.js";
import thePoemOfForce from "./philosophy/the-poem-of-force.js";
import religionEthicalFoundations from "./anthropology/religion-ethical-foundations.js";
import religionRitualPractice from "./religion/religion-ritual-practice.js";
import thermodynamics from "./physics/thermodynamics.js";
import tropicalCycloneMachine from "./atmospheric-science/tropical-cyclone-machine.js";
import tropicalCycloneThreat from "./atmospheric-science/tropical-cyclone-threat.js";
import tornadoes from "./anthropology/tornadoes.js";
import earthquakesCause from "./geology/earthquakes-cause.js";
import earthquakesShaking from "./geology/earthquakes-shaking.js";
import groundwater from "./geography/groundwater.js";
import groundwaterJourney from "./geography/groundwater-journey.js";
import hydrologyHumanWater from "./geography/hydrology-human-water.js";
import hydrologyLandAndGroundwater from "./geography/hydrology-land-and-groundwater.js";
import hydrologyWaterCycle from "./geography/hydrology-water-cycle.js";
import mountainsLifeOfARange from "./geology/mountains-life-of-a-range.js";
import mountainsReadingTheRange from "./geology/mountains-reading-the-range.js";
import rocksFormationCycle from "./geology/rocks-formation-cycle.js";
import rocksReadingEvidence from "./geology/rocks-reading-evidence.js";
import russianLiteratureArgument from "./literary-history/russian-literature-argument.js";
import russianLiteratureInvention from "./literary-history/russian-literature-invention.js";
import typography from "./art/typography.js";
import homonymsInContext from "./vocabulary/homonyms-in-context.js";
import anatomyOfVillains from "./literary-history/anatomy-of-villains.js";
import flowerAnatomy from "./botany/flower-anatomy.js";
import flowerPollinationFruit from "./botany/flower-pollination-fruit.js";
import unyieldingNeighbors from "./vocabulary/unyielding-neighbors.js";
import yieldingNeighbors from "./vocabulary/yielding-neighbors.js";
import innateIntrinsicInherent from "./vocabulary/innate-intrinsic-inherent.js";
import quietNeighbors from "./vocabulary/quiet-neighbors.js";
import shortLivedWords from "./vocabulary/short-lived-words.js";
import biostatisticsDesignMeasuresInference from "./public-health/biostatistics-design-measures-inference.js";
import biostatisticsValidityModelsDiagnostics from "./public-health/biostatistics-validity-models-diagnostics.js";
import restraintInSpeech from "./vocabulary/restraint-in-speech.js";
import troublesomeNeighbors from "./vocabulary/troublesome-neighbors.js";
import cinematography from "./film/cinematography.js";
import octopusPlayAdjudication from "./zoology/octopus-play-adjudication.js";
import octopusPlayStages from "./zoology/octopus-play-stages.js";
import digestiveAbsorptionControl from "./physiology-medicine/digestive-absorption-control.js";
import digestiveBreakdown from "./physiology-medicine/digestive-breakdown.js";
import religionSharedBeliefs from "./religion/religion-shared-beliefs.js";
import statisticalMechanics from "./physics/statistical-mechanics.js";
import whyTheGramStainWorks from "./microbiology/why-the-gram-stain-works.js";
import cellularEnergy from "./biology/cellular-energy.js";
import chiralityIsomerClasses from "./chemistry/chirality-isomer-classes.js";
import chiralityLabelsAndLight from "./chemistry/chirality-labels-and-light.js";
import energyFlowsOneWay from "./biology/energy-flows-one-way.js";
import functionalGroupsOrganic from "./chemistry/functional-groups-organic.js";
import massiveStarsRemnantsAndRecycling from "./astronomy/massive-stars-remnants-and-recycling.js";
import solarSystemInner from "./astronomy/solar-system-inner.js";
import solarSystemOuter from "./astronomy/solar-system-outer.js";
import stellarFormationAndSunlikeEvolution from "./astronomy/stellar-formation-and-sunlike-evolution.js";
import climateChangeAndManufacturedDoubt from "./atmospheric-science/climate-change-and-manufactured-doubt.js";
import fungalDiseasesVegetables from "./botany/fungal-diseases-vegetables.js";
import manulColdSteppeCat from "./zoology/manul-cold-steppe-cat.js";
import manulUnderPressure from "./zoology/manul-under-pressure.js";
import personPlaceAndTime from "./public-health/person-place-and-time.js";
import acidBaseBalance from "./physiology-medicine/acid-base-balance.js";
import buffersAndTitration from "./chemistry/buffers-and-titration.js";
import concentratingAndDilutingUrine from "./physiology-medicine/concentrating-and-diluting-urine.js";
import controlOfBreathing from "./physiology-medicine/control-of-breathing.js";
import gasExchangeAndTransport from "./physiology-medicine/gas-exchange-and-transport.js";
import gastricAcidSecretion from "./physiology-medicine/gastric-acid-secretion.js";
import hemostasis from "./physiology-medicine/hemostasis.js";
import howNeuronsFireAndSignal from "./physiology-medicine/how-neurons-fire-and-signal.js";
import legumesHorticulture from "./botany/legumes-horticulture.js";
import mechanicsOfBreathing from "./physiology-medicine/mechanics-of-breathing.js";
import membranesSetCellConditions from "./physiology-medicine/membranes-set-cell-conditions.js";
import nightshadesHorticulture from "./botany/nightshades-horticulture.js";
import regulatingArterialPressure from "./physiology-medicine/regulating-arterial-pressure.js";
import settingAndDefendingCoreTemperature from "./physiology-medicine/setting-and-defending-core-temperature.js";
import ecologyCommunityInteractions from "./ecology/ecology-community-interactions.js";
import ecologyEnergyFlow from "./ecology/ecology-energy-flow.js";
import ecologyNutrientCycles from "./ecology/ecology-nutrient-cycles.js";
import ecologyPopulations from "./ecology/ecology-populations.js";
import hypothalamicPituitaryAxes from "./physiology-medicine/hypothalamic-pituitary-axes.js";
import microcirculationAndLocalBloodFlow from "./physiology-medicine/microcirculation-and-local-blood-flow.js";
import regulatingBloodGlucose from "./physiology-medicine/regulating-blood-glucose.js";
import rhythmicExcitationOfTheHeart from "./physiology-medicine/rhythmic-excitation-of-the-heart.js";
import theAutonomicNervousSystem from "./physiology-medicine/the-autonomic-nervous-system.js";
import anemiaClassificationClinical from "./medicine/anemia-classification-clinical.js";
import arthritisPatternRecognition from "./medicine/arthritis-pattern-recognition.js";
import attackAndDefenseNetworks from "./computer-science/attack-and-defense-networks.js";
import bacterialArchitectures from "./microbiology/bacterial-architectures.js";
import bloodGroupsAndTransfusion from "./physiology-medicine/blood-groups-and-transfusion.js";
import brassicasHorticulture from "./botany/brassicas-horticulture.js";
import consonantsAndVowels from "./linguistics/consonants-and-vowels.js";
import digestionAndAbsorptionOfNutrients from "./physiology-medicine/digestion-and-absorption-of-nutrients.js";
import energyBalanceAndFoodIntake from "./physiology-medicine/energy-balance-and-food-intake.js";
import excitationContractionCoupling from "./physiology-medicine/excitation-contraction-coupling.js";
import forcesAndNewtonsLaws from "./physics/forces-and-newtons-laws.js";
import fromSampleToPopulation from "./math/from-sample-to-population.js";
import fungalFormsAndHabitats from "./microbiology/fungal-forms-and-habitats.js";
import gastrointestinalMotility from "./physiology-medicine/gastrointestinal-motility.js";
import gradingMuscleForce from "./physiology-medicine/grading-muscle-force.js";
import gravityAndOrbits from "./physics/gravity-and-orbits.js";
import hardPowerSoftPower from "./political-science/hard-power-soft-power.js";
import howTheInternetMovesAMessage from "./computer-science/how-the-internet-moves-a-message.js";
import infectionSyndromesBedside from "./medicine/infection-syndromes-bedside.js";
import languageInSociety from "./linguistics/language-in-society.js";
import locksAndKeysCryptography from "./computer-science/locks-and-keys-cryptography.js";
import makingAndRecyclingRedBloodCells from "./physiology-medicine/making-and-recycling-red-blood-cells.js";
import meaningBeyondWords from "./linguistics/meaning-beyond-words.js";
import meetingTheDemandsOfExercise from "./physiology-medicine/meeting-the-demands-of-exercise.js";
import momentumAndEnergyConservation from "./physics/momentum-and-energy-conservation.js";
import morphemesAndSentences from "./linguistics/morphemes-and-sentences.js";
import parasiteLifeCycles from "./microbiology/parasite-life-cycles.js";
import phonemesAndPatterns from "./linguistics/phonemes-and-patterns.js";
import rulesOfChance from "./math/rules-of-chance.js";
import somaticSensationAndPain from "./physiology-medicine/somatic-sensation-and-pain.js";
import summarizingData from "./math/summarizing-data.js";
import tnmCancerStaging from "./medicine/tnm-cancer-staging.js";
import trustOnTheWireTlsPki from "./computer-science/trust-on-the-wire-tls-pki.js";
import virusBuildAndTakeover from "./microbiology/virus-build-and-takeover.js";
import assessmentForLearning from "./education-learning-sciences/assessment-for-learning.js";
import backwardDesign from "./education-learning-sciences/backward-design.js";
import citiesAndUrbanization from "./human-geography/cities-and-urbanization.js";
import currentAndCircuits from "./physics/current-and-circuits.js";
import diffusionOfSocialChange from "./sociology/diffusion-of-social-change.js";
import electricChargeAndField from "./physics/electric-charge-and-field.js";
import epithelialTransport from "./physiology-medicine/epithelial-transport.js";
import gradualInstitutionalChange from "./sociology/gradual-institutional-change.js";
import howLearningSticks from "./education-learning-sciences/how-learning-sticks.js";
import magnetismAndInduction from "./physics/magnetism-and-induction.js";
import migrationGeography from "./human-geography/migration-geography.js";
import populationGeography from "./human-geography/population-geography.js";
import signalTransduction from "./physiology-medicine/signal-transduction.js";
import socialMovementMobilization from "./sociology/social-movement-mobilization.js";
import aminoAcidSideChains from "./biochemistry/amino-acid-side-chains.js";
import antibodyDiversityAndSelection from "./biology/antibody-diversity-and-selection.js";
import antibodyEffectorMechanisms from "./biology/antibody-effector-mechanisms.js";
import businessCyclesAndStabilization from "./economics/business-cycles-and-stabilization.js";
import climateChangeAndTheAtmosphere from "./atmospheric-science/climate-change-and-the-atmosphere.js";
import driversOfEconomicGrowth from "./economics/drivers-of-economic-growth.js";
import drugMetabolismAndInteractions from "./pharmacology/drug-metabolism-and-interactions.js";
import drugReceptorInteractions from "./pharmacology/drug-receptor-interactions.js";
import earthsAtmosphere from "./atmospheric-science/earths-atmosphere.js";
import enzymesCatalysisAndControl from "./biochemistry/enzymes-catalysis-and-control.js";
import floodDroughtAndPopulation from "./human-geography/flood-drought-and-population.js";
import fromBindingToResponse from "./biology/from-binding-to-response.js";
import helperTCellPrograms from "./biology/helper-t-cell-programs.js";
import histidineAndEnzymeCatalysis from "./biochemistry/histidine-and-enzyme-catalysis.js";
import howAgenciesMakeLaw from "./law-governance/how-agencies-make-law.js";
import howMemoriesLastAndFail from "./neuroscience/how-memories-last-and-fail.js";
import howMemoryWorks from "./neuroscience/how-memory-works.js";
import hypersensitivityReactions from "./biology/hypersensitivity-reactions.js";
import innateThreatRecognition from "./biology/innate-threat-recognition.js";
import materialsAndFailure from "./engineering/materials-and-failure.js";
import measuringTheEconomy from "./economics/measuring-the-economy.js";
import moneyAndCentralBanking from "./economics/money-and-central-banking.js";
import movingThePower from "./engineering/moving-the-power.js";
import pharmacokineticsAdme from "./pharmacology/pharmacokinetics-adme.js";
import proteinStructureAndFolding from "./biochemistry/protein-structure-and-folding.js";
import requiemForTheAmericanDream from "./economics/requiem-for-the-american-dream.js";
import shapingTheResponse from "./engineering/shaping-the-response.js";
import signalsAndTheMembrane from "./biology/signals-and-the-membrane.js";
import tCellScrutinyAndRestraint from "./biology/t-cell-scrutiny-and-restraint.js";
import theCriticsOfCapitalism from "./economics/the-critics-of-capitalism.js";
import theMarxianCritique from "./economics/the-marxian-critique.js";
import attentionAndWorkingMemory from "./psychology/attention-and-working-memory.js";
import emotionAndMemory from "./neuroscience/emotion-and-memory.js";
import sleepAndMemory from "./neuroscience/sleep-and-memory.js";
import algorithmDesignAndComplexity from "./computer-science/algorithm-design-and-complexity.js";
import architectureArchesAndVaults from "./architecture/architecture-arches-and-vaults.js";
import architectureBuildingMaterials from "./architecture/architecture-building-materials.js";
import architectureDaylightAndShadow from "./architecture/architecture-daylight-and-shadow.js";
import architectureFramesAndShells from "./architecture/architecture-frames-and-shells.js";
import architecturePlansAndTypologies from "./architecture/architecture-plans-and-typologies.js";
import architectureProportionAndOrders from "./architecture/architecture-proportion-and-orders.js";
import artCanonPowerAndReproduction from "./art/art-canon-power-and-reproduction.js";
import artReadingFormAndSigns from "./art/art-reading-form-and-signs.js";
import beyondSimpleDominance from "./biology/beyond-simple-dominance.js";
import chromosomalInheritance from "./biology/chromosomal-inheritance.js";
import climatologyClimateModelsAndAttribution from "./atmospheric-science/climatology-climate-models-and-attribution.js";
import climatologyEnergyBalanceAndFeedbacks from "./atmospheric-science/climatology-energy-balance-and-feedbacks.js";
import climatologyPaleoclimateAndIceAges from "./atmospheric-science/climatology-paleoclimate-and-ice-ages.js";
import controlCompensationAndRobustTradeoffs from "./engineering/control-compensation-and-robust-tradeoffs.js";
import controlModelingAndFrequencyAnalysis from "./engineering/control-modeling-and-frequency-analysis.js";
import disinfoAffectAndInoculation from "./media-information-literacy/disinfo-affect-and-inoculation.js";
import disinfoNetworkedAmplification from "./media-information-literacy/disinfo-networked-amplification.js";
import disinfoStateInfluenceOperations from "./media-information-literacy/disinfo-state-influence-operations.js";
import earthsGlobalWinds from "./atmospheric-science/earths-global-winds.js";
import linearAndAssociativeStructures from "./computer-science/linear-and-associative-structures.js";
import mechFluidFlowAndTurbomachinery from "./engineering/mech-fluid-flow-and-turbomachinery.js";
import mechHeatTransferAndThermalDesign from "./engineering/mech-heat-transfer-and-thermal-design.js";
import mechKinematicsAndMechanisms from "./engineering/mech-kinematics-and-mechanisms.js";
import mendelianInheritance from "./biology/mendelian-inheritance.js";
import metaphysicsBeingUniversalsAndIdentity from "./philosophy/metaphysics-being-universals-and-identity.js";
import metaphysicsCausationTimeAndModality from "./philosophy/metaphysics-causation-time-and-modality.js";
import metaphysicsMindAndWorld from "./philosophy/metaphysics-mind-and-world.js";
import morphologyGrammaticalCategories from "./linguistics/morphology-grammatical-categories.js";
import morphologyProcessesAndTypology from "./linguistics/morphology-processes-and-typology.js";
import oceanCirculation from "./oceanography-marine-science/ocean-circulation.js";
import phoneticsAcousticsAndProsody from "./linguistics/phonetics-acoustics-and-prosody.js";
import phonologyProcessesAndAlternations from "./linguistics/phonology-processes-and-alternations.js";
import phonologySoundChange from "./linguistics/phonology-sound-change.js";
import pragmaticsInteractionAndPoliteness from "./linguistics/pragmatics-interaction-and-politeness.js";
import sacredTextsMaterialAndPerformative from "./religion/sacred-texts-material-and-performative.js";
import semanticsLexicalRelations from "./linguistics/semantics-lexical-relations.js";
import semanticsSentenceMeaning from "./linguistics/semantics-sentence-meaning.js";
import sociolinguisticsContactAndCreoles from "./linguistics/sociolinguistics-contact-and-creoles.js";
import sociolinguisticsShiftAndRevitalization from "./linguistics/sociolinguistics-shift-and-revitalization.js";
import sociolinguisticsStandardizationAndPolicy from "./linguistics/sociolinguistics-standardization-and-policy.js";
import standingBetween from "./peace-conflict-studies/standing-between.js";
import syntaxValencyAndClauses from "./linguistics/syntax-valency-and-clauses.js";
import transitionMetalCoordination from "./chemistry/transition-metal-coordination.js";
import treesHeapsAndGraphs from "./computer-science/trees-heaps-and-graphs.js";

export const PUZZLES = [
  energyFlow,
  mathFoundations,
  statesOfMatter,
  democracyHistory,
  sentenceStructure,
  bodySystems,
  algebraBasics,
  dataProbability,
  ancientCivilizations,
  economicSystems,
  literaryDevices,
  poeticForms,
  authoritarianRegimes,
  psychologySchools,
  sociologyParadigms,
  epistemologySchools,
  fundamentalForces,
  philosophyBranches,
  revolutionsModernWorld,
  mediaLiteracy,
  socialMediaHygeine,
  quotationsAndAttribution,
  imagesOutOfContext,
  aiGeneratedSyntheticMedia,
  breathingGasExchange,
  howTheHeartPumps,
  integumentarySystem,
  maintainingHomeostasis,
  interpretingAText,
  readingAPainting,
  mythRitualAndSymbol,
  lacansThreeRegisters,
  climateAndLivelihoods,
  riverBasinsAndHumanLife,
  evidenceAndInferenceAcrossDisciplines,
  revolutionsAsAProcess,
  signalsAndRegulationInTheBody,
  performanceCreatesMeaning,
  theWebCanon,
  theWebsBargain,
  theProgrammersBargain,
  languageDesignChoices,
  researchLanguagesAndFutureDirections,
  fromResearchLanguageToProduction,
  designingForProgrammerErgonomics,
  whereFailuresStop,
  learningFromExamples,
  neuralNetworksLayerByLayer,
  howLanguageModelsGenerateText,
  choiceUnderInfluence,
  theHiddenTransaction,
  manufacturedPressure,
  controlAndExit,
  afterTheClick,
  whenManipulationBecomesNormal,
  restoringHonestChoice,
  whenSystemsStopSeeingPeople,
  distortionAndMagnification,
  restorativePatterns,
  fromPersonToObject,
  whenCorrectionFails,
  moralDisengagementAndMoralInversion,
  closingTheLoop,
  circuitTheoryBasics,
  microcontrollerFamilies,
  microcontrollerApplications,
  whatPublicHealthDoes,
  fromEvidenceToAction,
  whatSurvivedTheRecord,
  countedAndModeled,
  beforeItCrosses,
  buildingAtomsAndIons,
  whyAtomsBond,
  readingChemicalReactions,
  energyRateAndEquilibrium,
  insideTheCell,
  cellDivisionAndInheritance,
  howPopulationsEvolve,
  fromDnaToGeneExpression,
  fromReadsToAGenome,
  readingGeneticVariation,
  whenBiologyBecomesData,
  aligningBiologicalSequences,
  reproducibleBioinformaticsWorkflows,
  howAPictureDirectsTheEye,
  theWorkOfColor,
  whyArtChangesWhatItSees,
  whereMeaningComesFrom,
  whatATestResultMeans,
  filmClassics,
  televisionLandmarks,
  popularMusicMilestones,
  videoGameHistory,
  musicTheoryBasics,
  filmTheoryBasics,
  dataScienceBasics,
  gameTheoryBasics,
  finiteAndInfiniteGames,
  evolutionOfCooperation,
  howCouplesGetStuck,
  governingTheCommons,
  waysOutOfAConflict,
  classicalNarrativeArchitecture,
  theBirthOfTheDrive,
  confrontingTheShadow,
  modelsOfTheDividedMind,
  theManufacturedDesire,
  solidarityInBrokenness,
  exitVoiceAndLoyalty,
  whyLeavingIsntFree,
  whatGetsSaidInTheOpen,
  whatGetsSaidOffstage,
  designedNotToChoose,
  soundDesignInFilm,
  filmMovements,
  genreAndSpectatorship,
  theGroupsOtherTask,
  theUsesOfHierarchy,
  whenTheStructureStopsHolding,
  takingOffTheEngineeringHat,
  theLeaderWrittenLarge,
  diatonicModes,
  powerAuthorityAndTheState,
  separationOfPowersAndFederalism,
  powerOverPowerTo,
  whenAttentionIsntAChoice,
  flowAndTheAutotelicSelf,
  theEvolutionaryUsesOfPlay,
  trueSelfFalseSelf,
  freedomFromFreedomTo,
  doseOfReality,
  powerAndViolence,
  hegemonyAndConsent,
  threeFacesOfPower,
  theScaffoldAndTheTimetable,
  powerWithoutACenter,
  theQuietRebellion,
  higherLaw,
  twoImprisonments,
  outOfTheSpotlight,
  theReconversion,
  aRadicalRevolutionOfValues,
  theMilitaryIndustrialComplex,
  achillesInVietnam,
  onKilling,
  warIsAForceThatGivesUsMeaning,
  theLiteratureOfRefusal,
  excusableNotJustifiable,
  theHobbesianImperative,
  theCivilizingMission,
  manufacturingConsent,
  erosionOfTheFloor,
  humanOutOfTheLoop,
  witnessWithoutASword,
  howToSellAGenocide,
  gettingInsideTheRoom,
  theLongGame,
  asymmetricRemoteWarfare,
  goldenShields,
  asSoonAsMadeReady,
  beyondTheMandate,
  safeLegalEthicalEffective,
  acidsBasesAndPh,
  operationalAmplifiers,
  reciprocityAndKinshipDistance,
  rhetoricalAppeals,
  continuityEditing,
  meterGroupingAndDivision,
  howLightMakesForm,
  storyAndDiscourse,
  howTheKidneyFormsUrine,
  plateBoundaryLandforms,
  whatTheCameraKnows,
  intermolecularForcesAndProperties,
  theGrammarOfGenocide,
  deterrenceByPresence,
  theoriesOfTheSublime,
  howArtRepresentsSpace,
  ritesOfPassage,
  matterWavesAndQuantumOutcomes,
  lightWaveAndParticleEvidence,
  fromFeaturesToMetabolicMeaning,
  measuringTheMetabolome,
  proteomicsFromPeptidesToProteoforms,
  epigenomics,
  consonance,
  dissonanceAndItsTreatment,
  accretiveHealthScandal,
  theManufactureOfCompliance,
  architectureCarvingEnclosure,
  architectureMovingThroughLight,
  gandhisTruth,
  legibleEarly,
  lymphaticSystem,
  malignantAggression,
  muscularSystem,
  oathBetrayed,
  reproductiveHormones,
  senseAndReference,
  theCapacityToHarm,
  theNaziDoctors,
  thePoemOfForce,
  religionEthicalFoundations,
  religionRitualPractice,
  thermodynamics,
  tropicalCycloneMachine,
  tropicalCycloneThreat,
  tornadoes,
  earthquakesCause,
  earthquakesShaking,
  groundwater,
  groundwaterJourney,
  hydrologyHumanWater,
  hydrologyLandAndGroundwater,
  hydrologyWaterCycle,
  mountainsLifeOfARange,
  mountainsReadingTheRange,
  rocksFormationCycle,
  rocksReadingEvidence,
  russianLiteratureArgument,
  russianLiteratureInvention,
  typography,
  homonymsInContext,
  anatomyOfVillains,
  flowerAnatomy,
  flowerPollinationFruit,
  unyieldingNeighbors,
  yieldingNeighbors,
  innateIntrinsicInherent,
  quietNeighbors,
  shortLivedWords,
  biostatisticsDesignMeasuresInference,
  biostatisticsValidityModelsDiagnostics,
  restraintInSpeech,
  troublesomeNeighbors,
  cinematography,
  octopusPlayAdjudication,
  octopusPlayStages,
  digestiveAbsorptionControl,
  digestiveBreakdown,
  religionSharedBeliefs,
  statisticalMechanics,
  whyTheGramStainWorks,
  cellularEnergy,
  chiralityIsomerClasses,
  chiralityLabelsAndLight,
  energyFlowsOneWay,
  functionalGroupsOrganic,
  massiveStarsRemnantsAndRecycling,
  solarSystemInner,
  solarSystemOuter,
  stellarFormationAndSunlikeEvolution,
  climateChangeAndManufacturedDoubt,
  fungalDiseasesVegetables,
  manulColdSteppeCat,
  manulUnderPressure,
  personPlaceAndTime,
  acidBaseBalance,
  buffersAndTitration,
  concentratingAndDilutingUrine,
  controlOfBreathing,
  gasExchangeAndTransport,
  gastricAcidSecretion,
  hemostasis,
  howNeuronsFireAndSignal,
  legumesHorticulture,
  mechanicsOfBreathing,
  membranesSetCellConditions,
  nightshadesHorticulture,
  regulatingArterialPressure,
  settingAndDefendingCoreTemperature,
  ecologyCommunityInteractions,
  ecologyEnergyFlow,
  ecologyNutrientCycles,
  ecologyPopulations,
  hypothalamicPituitaryAxes,
  microcirculationAndLocalBloodFlow,
  regulatingBloodGlucose,
  rhythmicExcitationOfTheHeart,
  theAutonomicNervousSystem,
  anemiaClassificationClinical,
  arthritisPatternRecognition,
  attackAndDefenseNetworks,
  bacterialArchitectures,
  bloodGroupsAndTransfusion,
  brassicasHorticulture,
  consonantsAndVowels,
  digestionAndAbsorptionOfNutrients,
  energyBalanceAndFoodIntake,
  excitationContractionCoupling,
  forcesAndNewtonsLaws,
  fromSampleToPopulation,
  fungalFormsAndHabitats,
  gastrointestinalMotility,
  gradingMuscleForce,
  gravityAndOrbits,
  hardPowerSoftPower,
  howTheInternetMovesAMessage,
  infectionSyndromesBedside,
  languageInSociety,
  locksAndKeysCryptography,
  makingAndRecyclingRedBloodCells,
  meaningBeyondWords,
  meetingTheDemandsOfExercise,
  momentumAndEnergyConservation,
  morphemesAndSentences,
  parasiteLifeCycles,
  phonemesAndPatterns,
  rulesOfChance,
  somaticSensationAndPain,
  summarizingData,
  tnmCancerStaging,
  trustOnTheWireTlsPki,
  virusBuildAndTakeover,
  assessmentForLearning,
  backwardDesign,
  citiesAndUrbanization,
  currentAndCircuits,
  diffusionOfSocialChange,
  electricChargeAndField,
  epithelialTransport,
  gradualInstitutionalChange,
  howLearningSticks,
  magnetismAndInduction,
  migrationGeography,
  populationGeography,
  signalTransduction,
  socialMovementMobilization,
  aminoAcidSideChains,
  antibodyDiversityAndSelection,
  antibodyEffectorMechanisms,
  businessCyclesAndStabilization,
  climateChangeAndTheAtmosphere,
  driversOfEconomicGrowth,
  drugMetabolismAndInteractions,
  drugReceptorInteractions,
  earthsAtmosphere,
  enzymesCatalysisAndControl,
  floodDroughtAndPopulation,
  fromBindingToResponse,
  helperTCellPrograms,
  histidineAndEnzymeCatalysis,
  howAgenciesMakeLaw,
  howMemoriesLastAndFail,
  howMemoryWorks,
  hypersensitivityReactions,
  innateThreatRecognition,
  materialsAndFailure,
  measuringTheEconomy,
  moneyAndCentralBanking,
  movingThePower,
  pharmacokineticsAdme,
  proteinStructureAndFolding,
  requiemForTheAmericanDream,
  shapingTheResponse,
  signalsAndTheMembrane,
  tCellScrutinyAndRestraint,
  theCriticsOfCapitalism,
  theMarxianCritique,
  attentionAndWorkingMemory,
  emotionAndMemory,
  sleepAndMemory,
  algorithmDesignAndComplexity,
  architectureArchesAndVaults,
  architectureBuildingMaterials,
  architectureDaylightAndShadow,
  architectureFramesAndShells,
  architecturePlansAndTypologies,
  architectureProportionAndOrders,
  artCanonPowerAndReproduction,
  artReadingFormAndSigns,
  beyondSimpleDominance,
  chromosomalInheritance,
  climatologyClimateModelsAndAttribution,
  climatologyEnergyBalanceAndFeedbacks,
  climatologyPaleoclimateAndIceAges,
  controlCompensationAndRobustTradeoffs,
  controlModelingAndFrequencyAnalysis,
  disinfoAffectAndInoculation,
  disinfoNetworkedAmplification,
  disinfoStateInfluenceOperations,
  earthsGlobalWinds,
  linearAndAssociativeStructures,
  mechFluidFlowAndTurbomachinery,
  mechHeatTransferAndThermalDesign,
  mechKinematicsAndMechanisms,
  mendelianInheritance,
  metaphysicsBeingUniversalsAndIdentity,
  metaphysicsCausationTimeAndModality,
  metaphysicsMindAndWorld,
  morphologyGrammaticalCategories,
  morphologyProcessesAndTypology,
  oceanCirculation,
  phoneticsAcousticsAndProsody,
  phonologyProcessesAndAlternations,
  phonologySoundChange,
  pragmaticsInteractionAndPoliteness,
  sacredTextsMaterialAndPerformative,
  semanticsLexicalRelations,
  semanticsSentenceMeaning,
  sociolinguisticsContactAndCreoles,
  sociolinguisticsShiftAndRevitalization,
  sociolinguisticsStandardizationAndPolicy,
  standingBetween,
  syntaxValencyAndClauses,
  transitionMetalCoordination,
  treesHeapsAndGraphs,
];

export default PUZZLES;
