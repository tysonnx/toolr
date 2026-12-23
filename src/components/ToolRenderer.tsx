"use client";
import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ToolItem } from "@/config/tools";
import { CATEGORY_ACCENTS, CATEGORY_LABELS } from "@/lib/categoryMeta";
import { getPlatformBadgeLabel } from "@/lib/platform";
import { renderToolIcon } from "@/lib/toolIcons";
import { useLocalTools } from "@/hooks/useLocalTools";
import ImageConverter from "@/tools/ImageConverter";
import JsonFormatter from "@/tools/JsonFormatter";
import QrGenerator from "@/tools/QrGenerator";
import MergePdf from "@/tools/MergePdf";
import DiffChecker from "@/tools/DiffChecker";
import ExpenseSplitter from "@/tools/ExpenseSplitter";
import CryptoToolkit from "@/tools/CryptoToolkit";
import RegexTester from "@/tools/RegexTester";
import EncoderDecoder from "@/tools/EncoderDecoder";
import MarkdownPreview from "@/tools/MarkdownPreview";
import ColorStudio from "@/tools/ColorStudio";
import UuidGenerator from "@/tools/UuidGenerator";
import CronParser from "@/tools/CronParser";
import TimestampConverter from "@/tools/TimestampConverter";
import WordCounter from "@/tools/WordCounter";
import CaseConverter from "@/tools/CaseConverter";
import CsvToJson from "@/tools/CsvToJson";
import UrlParser from "@/tools/UrlParser";
import NumberBaseConverter from "@/tools/NumberBaseConverter";
import ChmodCalculator from "@/tools/ChmodCalculator";
import ByteConverter from "@/tools/ByteConverter";
import DuplicateRemover from "@/tools/DuplicateRemover";
import SlugGenerator from "@/tools/SlugGenerator";
import PomodoroTimer from "@/tools/PomodoroTimer";
import AspectRatioCalc from "@/tools/AspectRatioCalc";
import ImageCompressor from "@/tools/ImageCompressor";
import ImageResizer from "@/tools/ImageResizer";
import SplitPdf from "@/tools/SplitPdf";
import ImageToPdf from "@/tools/ImageToPdf";
import ExifRemover from "@/tools/ExifRemover";
import ImageRotateFlip from "@/tools/ImageRotateFlip";
import ImageWatermark from "@/tools/ImageWatermark";
import PhotoAdjustments from "@/tools/PhotoAdjustments";
import ImageColorPicker from "@/tools/ImageColorPicker";
import ImageCropper from "@/tools/ImageCropper";
import CircleCrop from "@/tools/CircleCrop";
import BlurImageRegion from "@/tools/BlurImageRegion";
import MemeGenerator from "@/tools/MemeGenerator";
import PhotoCollageMaker from "@/tools/PhotoCollageMaker";
import SideBySideImages from "@/tools/SideBySideImages";
import PassportPhotoMaker from "@/tools/PassportPhotoMaker";
import FaviconGenerator from "@/tools/FaviconGenerator";
import WhiteBackgroundHelper from "@/tools/WhiteBackgroundHelper";
import ImageToBase64 from "@/tools/ImageToBase64";
import Base64ToImage from "@/tools/Base64ToImage";
import SvgOptimizer from "@/tools/SvgOptimizer";
import PixelateImage from "@/tools/PixelateImage";
import RoundedCornersImage from "@/tools/RoundedCornersImage";
import ImageBorderAdder from "@/tools/ImageBorderAdder";
import ColorPaletteExtractor from "@/tools/ColorPaletteExtractor";
import ImageGridSplitter from "@/tools/ImageGridSplitter";
import ImageCompareSlider from "@/tools/ImageCompareSlider";
import OrganizePdf from "@/tools/OrganizePdf";
import PdfPageNumbers from "@/tools/PdfPageNumbers";
import PdfWatermark from "@/tools/PdfWatermark";
import RotatePdf from "@/tools/RotatePdf";
import CropPdf from "@/tools/CropPdf";
import PdfMetadataEditor from "@/tools/PdfMetadataEditor";
import SignPdf from "@/tools/SignPdf";
import PdfToText from "@/tools/PdfToText";
import CompressPdf from "@/tools/CompressPdf";
import RedactPdf from "@/tools/RedactPdf";
import MarkdownToPdf from "@/tools/MarkdownToPdf";
import HtmlToPdf from "@/tools/HtmlToPdf";
import PdfRepairTool from "@/tools/PdfRepairTool";
import PdfDocumentExporter from "@/tools/PdfDocumentExporter";
import ScreenRecorder from "@/tools/ScreenRecorder";
import VoiceRecorder from "@/tools/VoiceRecorder";
import VideoFrameCapture from "@/tools/VideoFrameCapture";
import TextToSpeech from "@/tools/TextToSpeech";
import SpeechToText from "@/tools/SpeechToText";
import ToneGenerator from "@/tools/ToneGenerator";
import NoiseGenerator from "@/tools/NoiseGenerator";
import MetronomeTool from "@/tools/MetronomeTool";
import BpmTapper from "@/tools/BpmTapper";
import MediaMetadataInspector from "@/tools/MediaMetadataInspector";
import SubtitleShifter from "@/tools/SubtitleShifter";
import AudioWaveformViewer from "@/tools/AudioWaveformViewer";
import VideoSpeedCalculator from "@/tools/VideoSpeedCalculator";
import AudioBitrateCalculator from "@/tools/AudioBitrateCalculator";
import BillSplitter from "@/tools/BillSplitter";
import RentSplitter from "@/tools/RentSplitter";
import TipCalculator from "@/tools/TipCalculator";
import LoanEmiCalculator from "@/tools/LoanEmiCalculator";
import CompoundInterestCalc from "@/tools/CompoundInterestCalc";
import SimpleInterestCalc from "@/tools/SimpleInterestCalc";
import SavingsGoalCalc from "@/tools/SavingsGoalCalc";
import DiscountCalculator from "@/tools/DiscountCalculator";
import VatGstCalculator from "@/tools/VatGstCalculator";
import SalaryHourlyConverter from "@/tools/SalaryHourlyConverter";
import FreelanceRateCalc from "@/tools/FreelanceRateCalc";
import MarginMarkupCalc from "@/tools/MarginMarkupCalc";
import RoiCalculator from "@/tools/RoiCalculator";
import BreakEvenCalc from "@/tools/BreakEvenCalc";
import InflationCalculator from "@/tools/InflationCalculator";
import SipCalculator from "@/tools/SipCalculator";
import SplitBillTaxTip from "@/tools/SplitBillTaxTip";
import InvoiceGenerator from "@/tools/InvoiceGenerator";
import ReceiptMaker from "@/tools/ReceiptMaker";
import QuoteMaker from "@/tools/QuoteMaker";
import BudgetPlanner from "@/tools/BudgetPlanner";
import CurrencyFormatterTool from "@/tools/CurrencyFormatterTool";
import NetWorthTracker from "@/tools/NetWorthTracker";
import LoremIpsumGenerator from "@/tools/LoremIpsumGenerator";
import FancyTextGenerator from "@/tools/FancyTextGenerator";
import LocalNotepad from "@/tools/LocalNotepad";
import TextReverser from "@/tools/TextReverser";
import FindAndReplace from "@/tools/FindAndReplace";
import LineSorter from "@/tools/LineSorter";
import LineNumberer from "@/tools/LineNumberer";
import PrefixSuffixLines from "@/tools/PrefixSuffixLines";
import StripHtmlTags from "@/tools/StripHtmlTags";
import HtmlEscape from "@/tools/HtmlEscape";
import BinaryMorseConverter from "@/tools/BinaryMorseConverter";
import MorseDecoder from "@/tools/MorseDecoder";
import SmartQuotesConverter from "@/tools/SmartQuotesConverter";
import ReadingLevelEstimator from "@/tools/ReadingLevelEstimator";
import TextDiffSummary from "@/tools/TextDiffSummary";
import HashtagExtractor from "@/tools/HashtagExtractor";
import EmailExtractor from "@/tools/EmailExtractor";
import UrlExtractor from "@/tools/UrlExtractor";
import AgeCalculator from "@/tools/AgeCalculator";
import DaysBetweenDates from "@/tools/DaysBetweenDates";
import DateAdder from "@/tools/DateAdder";
import PercentageCalculator from "@/tools/PercentageCalculator";
import PercentageChangeCalc from "@/tools/PercentageChangeCalc";
import BmiCalculator from "@/tools/BmiCalculator";
import BmrCalorieCalc from "@/tools/BmrCalorieCalc";
import UnitConverter from "@/tools/UnitConverter";
import CoinToss from "@/tools/CoinToss";
import DiceRoller from "@/tools/DiceRoller";
import SpinTheWheel from "@/tools/SpinTheWheel";
import RandomTeamGenerator from "@/tools/RandomTeamGenerator";
import RandomNumberGenerator from "@/tools/RandomNumberGenerator";
import WorldClock from "@/tools/WorldClock";
import TimezoneConverter from "@/tools/TimezoneConverter";
import BarcodeGenerator from "@/tools/BarcodeGenerator";
import SignaturePad from "@/tools/SignaturePad";
import TodoList from "@/tools/TodoList";
import HabitTracker from "@/tools/HabitTracker";
import ZipTool from "@/tools/ZipTool";
import StopwatchLaps from "@/tools/StopwatchLaps";
import CountdownTimer from "@/tools/CountdownTimer";
import JsonToCsv from "@/tools/JsonToCsv";
import JsonToYaml from "@/tools/JsonToYaml";
import YamlToJson from "@/tools/YamlToJson";
import SqlFormatter from "@/tools/SqlFormatter";
import CodeMinifier from "@/tools/CodeMinifier";
import CssGradientGenerator from "@/tools/CssGradientGenerator";
import CssBoxShadowGenerator from "@/tools/CssBoxShadowGenerator";
import CssBorderRadiusGenerator from "@/tools/CssBorderRadiusGenerator";
import CssFlexboxPlayground from "@/tools/CssFlexboxPlayground";
import FlexboxGridCheat from "@/tools/FlexboxGridCheat";
import HttpStatusLookup from "@/tools/HttpStatusLookup";
import MimeTypeLookup from "@/tools/MimeTypeLookup";
import UserAgentParser from "@/tools/UserAgentParser";
import Ipv4CidrCalculator from "@/tools/Ipv4CidrCalculator";
import SubnetMaskConverter from "@/tools/SubnetMaskConverter";
import BitwiseCalculator from "@/tools/BitwiseCalculator";
import AsciiTableConverter from "@/tools/AsciiTableConverter";
import Utf8ByteInspector from "@/tools/Utf8ByteInspector";
import GitCommandBuilder from "@/tools/GitCommandBuilder";
import GitignoreGenerator from "@/tools/GitignoreGenerator";
import ReadmeGenerator from "@/tools/ReadmeGenerator";
import SemverComparator from "@/tools/SemverComparator";
import CronNextRuns from "@/tools/CronNextRuns";
import JwtBuilder from "@/tools/JwtBuilder";
import HmacGenerator from "@/tools/HmacGenerator";
import KeypairGenerator from "@/tools/KeypairGenerator";
import EnvFormatter from "@/tools/EnvFormatter";
import MarkdownTableGenerator from "@/tools/MarkdownTableGenerator";
import HtmlTableToMarkdown from "@/tools/HtmlTableToMarkdown";
import RegexCheatSheet from "@/tools/RegexCheatSheet";
import AudioTrimTool from "@/tools/AudioTrimTool";
import ResumeBuilder from "@/tools/ResumeBuilder";
import ResumeTemplateGallery from "@/tools/ResumeTemplateGallery";
import ResumePdfCompressor from "@/tools/ResumePdfCompressor";
import ResumeToPdfExport from "@/tools/ResumeToPdfExport";
import ResumeWordCount from "@/tools/ResumeWordCount";
import AtsResumeScanner from "@/tools/AtsResumeScanner";
import ResumeKeywordMatcher from "@/tools/ResumeKeywordMatcher";
import ResumeBulletEnhancer from "@/tools/ResumeBulletEnhancer";
import ActionVerbsLibrary from "@/tools/ActionVerbsLibrary";
import ResumeSummaryGenerator from "@/tools/ResumeSummaryGenerator";
import CoverLetterBuilder from "@/tools/CoverLetterBuilder";
import ResumeToPlainText from "@/tools/ResumeToPlainText";
import ResumeJsonEditor from "@/tools/ResumeJsonEditor";
import ResumeHtmlExport from "@/tools/ResumeHtmlExport";
import ResumeFilenameFormatter from "@/tools/ResumeFilenameFormatter";
import ResumeFileSizeChecker from "@/tools/ResumeFileSizeChecker";
import ResumeRedactor from "@/tools/ResumeRedactor";
import ResumeVersionTracker from "@/tools/ResumeVersionTracker";
import SkillsMatrixBuilder from "@/tools/SkillsMatrixBuilder";
import LinkedInHeadlineBio from "@/tools/LinkedInHeadlineBio";
import StarInterviewBuilder from "@/tools/StarInterviewBuilder";
import ColdEmailTemplateGen from "@/tools/ColdEmailTemplateGen";
import ResignationLetterGen from "@/tools/ResignationLetterGen";
import ReferenceSheetBuilder from "@/tools/ReferenceSheetBuilder";
import SalaryOfferComparator from "@/tools/SalaryOfferComparator";
import ResumeChecklistTool from "@/tools/ResumeChecklistTool";
import ResumeScoreDiff from "@/tools/ResumeScoreDiff";
import InterviewQuestionBank from "@/tools/InterviewQuestionBank";
import NoticePeriodCalc from "@/tools/NoticePeriodCalc";
import ElevatorPitchBuilder from "@/tools/ElevatorPitchBuilder";
import PortfolioBioGenerator from "@/tools/PortfolioBioGenerator";
import GpaCalculator from "@/tools/GpaCalculator";
import GradeConverter from "@/tools/GradeConverter";
import CareerTimelineBuilder from "@/tools/CareerTimelineBuilder";
import NetworkingTracker from "@/tools/NetworkingTracker";
import SalaryNegotiationGen from "@/tools/SalaryNegotiationGen";
import ImageDpiCalc from "@/tools/ImageDpiCalc";
import ImageSepiaTint from "@/tools/ImageSepiaTint";
import ImageMirrorTile from "@/tools/ImageMirrorTile";
import ImageTextBanner from "@/tools/ImageTextBanner";
import PlaceholderImageGen from "@/tools/PlaceholderImageGen";
import HexToTailwind from "@/tools/HexToTailwind";
import CssClampGenerator from "@/tools/CssClampGenerator";
import ImageStripJoiner from "@/tools/ImageStripJoiner";
import SvgToPngConverter from "@/tools/SvgToPngConverter";
import ImageMetadataViewer from "@/tools/ImageMetadataViewer";
import PdfPageCounter from "@/tools/PdfPageCounter";
import PdfBlankPageAdder from "@/tools/PdfBlankPageAdder";
import PdfDuplicatePages from "@/tools/PdfDuplicatePages";
import PdfEvenOddSplitter from "@/tools/PdfEvenOddSplitter";
import PdfHeaderFooter from "@/tools/PdfHeaderFooter";
import PdfNupInfo from "@/tools/PdfNupInfo";
import TextToPdfTool from "@/tools/TextToPdfTool";
import CsvToPdfTable from "@/tools/CsvToPdfTable";
import PdfReversePages from "@/tools/PdfReversePages";
import PdfStampBadge from "@/tools/PdfStampBadge";
import HourlyToSalary from "@/tools/HourlyToSalary";
import OvertimeCalculator from "@/tools/OvertimeCalculator";
import CommissionCalculator from "@/tools/CommissionCalculator";
import CagrCalculator from "@/tools/CagrCalculator";
import RuleOf72Calc from "@/tools/RuleOf72Calc";
import EmergencyFundCalc from "@/tools/EmergencyFundCalc";
import DebtPayoffCalc from "@/tools/DebtPayoffCalc";
import PricePerUnitCalc from "@/tools/PricePerUnitCalc";
import StripeFeeCalculator from "@/tools/StripeFeeCalculator";
import SaasMrrCalculator from "@/tools/SaasMrrCalculator";
import TextToTitleList from "@/tools/TextToTitleList";
import CamelSnakeBatch from "@/tools/CamelSnakeBatch";
import RemoveEmptyLines from "@/tools/RemoveEmptyLines";
import TextChunkSplitter from "@/tools/TextChunkSplitter";
import WordFrequencyTool from "@/tools/WordFrequencyTool";
import PalindromeChecker from "@/tools/PalindromeChecker";
import TextColumnAligner from "@/tools/TextColumnAligner";
import ListComparator from "@/tools/ListComparator";
import ExtractNumbersTool from "@/tools/ExtractNumbersTool";
import SocialCharCounter from "@/tools/SocialCharCounter";
import PaceCalculator from "@/tools/PaceCalculator";
import WaterIntakeCalc from "@/tools/WaterIntakeCalc";
import SleepCycleCalc from "@/tools/SleepCycleCalc";
import FuelCostCalculator from "@/tools/FuelCostCalculator";
import ElectricityCostCalc from "@/tools/ElectricityCostCalc";
import AspectPrintRatio from "@/tools/AspectPrintRatio";
import WeekNumberCalc from "@/tools/WeekNumberCalc";
import MeetingTimeFinder from "@/tools/MeetingTimeFinder";
import RomanNumeralConv from "@/tools/RomanNumeralConv";
import BreathingTimer from "@/tools/BreathingTimer";
import JsonPathExtractor from "@/tools/JsonPathExtractor";
import JsonDiffViewer from "@/tools/JsonDiffViewer";
import CurlToFetch from "@/tools/CurlToFetch";
import QueryStringBuilder from "@/tools/QueryStringBuilder";
import CspHeaderBuilder from "@/tools/CspHeaderBuilder";
import CorsHeaderHelper from "@/tools/CorsHeaderHelper";
import SecurityHeadersGen from "@/tools/SecurityHeadersGen";
import SriHashGenerator from "@/tools/SriHashGenerator";
import RobotsTxtGenerator from "@/tools/RobotsTxtGenerator";
import MetaTagsGenerator from "@/tools/MetaTagsGenerator";
import PasswordStrengthCalc from "@/tools/PasswordStrengthCalc";
import PassphraseGenerator from "@/tools/PassphraseGenerator";
import OtpUriInspector from "@/tools/OtpUriInspector";
import Base32Encoder from "@/tools/Base32Encoder";
import HexTextConverter from "@/tools/HexTextConverter";
import UrlSlugBatch from "@/tools/UrlSlugBatch";
import IpBinaryConverter from "@/tools/IpBinaryConverter";
import RegexEscapeTool from "@/tools/RegexEscapeTool";
import JsonToGoStruct from "@/tools/JsonToGoStruct";
import JsonToZodSchema from "@/tools/JsonToZodSchema";
import PxToRemConverter from "@/tools/PxToRemConverter";
import CssTriangleGenerator from "@/tools/CssTriangleGenerator";
import CssFilterPlayground from "@/tools/CssFilterPlayground";
import GlassmorphismGen from "@/tools/GlassmorphismGen";
import KeyframeSnippetGen from "@/tools/KeyframeSnippetGen";
import SqlInsertBuilder from "@/tools/SqlInsertBuilder";
import ConventionalCommitGen from "@/tools/ConventionalCommitGen";
import ChangelogFormatter from "@/tools/ChangelogFormatter";
import DockerRunToCompose from "@/tools/DockerRunToCompose";
import XmlFormatter from "@/tools/XmlFormatter";
import AudioNoteTuner from "@/tools/AudioNoteTuner";
import AudioDelayCalc from "@/tools/AudioDelayCalc";
import ChordFinderTool from "@/tools/ChordFinderTool";
import VideoAspectSafeArea from "@/tools/VideoAspectSafeArea";
import FrameRateTimecode from "@/tools/FrameRateTimecode";
import StatisticsCalculator from "@/tools/StatisticsCalculator";
import FractionDecimalConv from "@/tools/FractionDecimalConv";
import QuadraticSolver from "@/tools/QuadraticSolver";
import BaseConvertBulk from "@/tools/BaseConvertBulk";
import HashCompareTool from "@/tools/HashCompareTool";
import FileCompressor from "@/tools/FileCompressor";
import ShareSafelyBlur from "@/tools/ShareSafelyBlur";
import ClipboardHistory from "@/tools/ClipboardHistory";
import DuplicateFinder from "@/tools/DuplicateFinder";
import PasswordGenerator from "@/tools/PasswordGenerator";
import ImageFit100Kb from "@/tools/ImageFit100Kb";
import BatchRenameZip from "@/tools/BatchRenameZip";
import DesktopOnlyPreview from "@/tools/DesktopOnlyPreview";
import PdfToImages from "@/tools/PdfToImages";
import OcrExtractText from "@/tools/OcrExtractText";
import VideoCompressor from "@/tools/VideoCompressor";
import VideoToGif from "@/tools/VideoToGif";


function renderTool(slug: string) {
  switch (slug) {
    case "image-converter":
      return <ImageConverter />;
    case "json-formatter":
      return <JsonFormatter />;
    case "qr-generator":
      return <QrGenerator />;
    case "merge-pdf":
      return <MergePdf />;
    case "diff-checker":
      return <DiffChecker />;
    case "expense-splitter":
      return <ExpenseSplitter />;
    case "crypto-toolkit":
      return <CryptoToolkit />;
    case "regex-tester":
      return <RegexTester />;
    case "encoder-decoder":
      return <EncoderDecoder />;
    case "markdown-preview":
      return <MarkdownPreview />;
    case "color-studio":
      return <ColorStudio />;
    case "uuid-generator":
      return <UuidGenerator />;
    case "cron-parser":
      return <CronParser />;
    case "timestamp-converter":
      return <TimestampConverter />;
    case "word-counter":
      return <WordCounter />;
    case "case-converter": 
      return <CaseConverter />;
    case "csv-to-json": 
      return <CsvToJson />;
    case "url-parser": 
      return <UrlParser />;
    case "number-base":
      return <NumberBaseConverter />;
    case "chmod-calculator": 
      return <ChmodCalculator />;
    case "byte-converter":
      return <ByteConverter />;
    case "duplicate-remover":
      return <DuplicateRemover />;
    case "slug-generator": 
      return <SlugGenerator />;
    case "pomodoro-timer": 
      return <PomodoroTimer />;
    case "aspect-ratio": 
      return <AspectRatioCalc />;
    case "image-compressor":
      return <ImageCompressor />;
    case "image-resizer":
      return <ImageResizer />;
    case "split-pdf":
      return <SplitPdf />;
    case "image-to-pdf":
      return <ImageToPdf />;
    case "exif-remover":
      return <ExifRemover />;
    case "image-rotate-flip":
      return <ImageRotateFlip />;
    case "image-watermark":
      return <ImageWatermark />;
    case "photo-adjustments":
      return <PhotoAdjustments />;
    case "image-color-picker":
      return <ImageColorPicker />;
    case "image-cropper":
      return <ImageCropper />;
    case "circle-crop":
      return <CircleCrop />;
    case "image-blur-region":
      return <BlurImageRegion />;
    case "meme-generator":
      return <MemeGenerator />;
    case "photo-collage":
      return <PhotoCollageMaker />;
    case "image-side-by-side":
      return <SideBySideImages />;
    case "passport-photo":
      return <PassportPhotoMaker />;
    case "favicon-generator":
      return <FaviconGenerator />;
    case "background-remover":
      return <WhiteBackgroundHelper />;
    case "image-to-base64":
      return <ImageToBase64 />;
    case "base64-to-image":
      return <Base64ToImage />;
    case "svg-optimizer":
      return <SvgOptimizer />;
    case "pixelate-image":
      return <PixelateImage />;
    case "rounded-corners":
      return <RoundedCornersImage />;
    case "image-border":
      return <ImageBorderAdder />;
    case "palette-extractor":
      return <ColorPaletteExtractor />;
    case "image-grid-split":
      return <ImageGridSplitter />;
    case "image-compare":
      return <ImageCompareSlider />;
    case "organize-pdf":
      return <OrganizePdf />;
    case "pdf-page-numbers":
      return <PdfPageNumbers />;
    case "pdf-watermark":
      return <PdfWatermark />;
    case "rotate-pdf":
      return <RotatePdf />;
    case "crop-pdf":
      return <CropPdf />;
    case "pdf-metadata":
      return <PdfMetadataEditor />;
    case "sign-pdf":
      return <SignPdf />;
    case "pdf-to-text":
      return <PdfToText />;
    case "compress-pdf":
      return <CompressPdf />;
    case "redact-pdf":
      return <RedactPdf />;
    case "markdown-to-pdf":
      return <MarkdownToPdf />;
    case "html-to-pdf":
      return <HtmlToPdf />;
    case "pdf-repair":
      return <PdfRepairTool />;
    case "pdf-invoice-export":
      return <PdfDocumentExporter />;
    case "screen-recorder":
      return <ScreenRecorder />;
    case "voice-recorder":
      return <VoiceRecorder />;
    case "video-frame-capture":
      return <VideoFrameCapture />;
    case "text-to-speech":
      return <TextToSpeech />;
    case "speech-to-text":
      return <SpeechToText />;
    case "tone-generator":
      return <ToneGenerator />;
    case "white-noise":
      return <NoiseGenerator />;
    case "metronome":
      return <MetronomeTool />;
    case "bpm-tapper":
      return <BpmTapper />;
    case "media-inspector":
      return <MediaMetadataInspector />;
    case "subtitle-shifter":
      return <SubtitleShifter />;
    case "audio-waveform":
      return <AudioWaveformViewer />;
    case "video-speed-calc":
      return <VideoSpeedCalculator />;
    case "audio-bitrate-calc":
      return <AudioBitrateCalculator />;
    case "bill-splitter":
      return <BillSplitter />;
    case "rent-splitter":
      return <RentSplitter />;
    case "tip-calculator":
      return <TipCalculator />;
    case "loan-emi":
      return <LoanEmiCalculator />;
    case "compound-interest":
      return <CompoundInterestCalc />;
    case "simple-interest":
      return <SimpleInterestCalc />;
    case "savings-goal":
      return <SavingsGoalCalc />;
    case "discount-calculator":
      return <DiscountCalculator />;
    case "vat-gst-calculator":
      return <VatGstCalculator />;
    case "salary-to-hourly":
      return <SalaryHourlyConverter />;
    case "freelance-rate":
      return <FreelanceRateCalc />;
    case "margin-markup":
      return <MarginMarkupCalc />;
    case "roi-calculator":
      return <RoiCalculator />;
    case "break-even":
      return <BreakEvenCalc />;
    case "inflation-calculator":
      return <InflationCalculator />;
    case "sip-calculator":
      return <SipCalculator />;
    case "split-bill-tax-tip":
      return <SplitBillTaxTip />;
    case "invoice-generator":
      return <InvoiceGenerator />;
    case "receipt-maker":
      return <ReceiptMaker />;
    case "quote-maker":
      return <QuoteMaker />;
    case "budget-planner":
      return <BudgetPlanner />;
    case "currency-formatter":
      return <CurrencyFormatterTool />;
    case "net-worth-calc":
      return <NetWorthTracker />;
    case "lorem-ipsum":
      return <LoremIpsumGenerator />;
    case "fancy-text":
      return <FancyTextGenerator />;
    case "local-notepad":
      return <LocalNotepad />;
    case "text-reverser":
      return <TextReverser />;
    case "find-replace":
      return <FindAndReplace />;
    case "line-sorter":
      return <LineSorter />;
    case "line-numberer":
      return <LineNumberer />;
    case "prefix-suffix":
      return <PrefixSuffixLines />;
    case "strip-html":
      return <StripHtmlTags />;
    case "html-escape":
      return <HtmlEscape />;
    case "binary-morse":
      return <BinaryMorseConverter />;
    case "morse-decoder":
      return <MorseDecoder />;
    case "smart-quotes":
      return <SmartQuotesConverter />;
    case "reading-level":
      return <ReadingLevelEstimator />;
    case "text-diff-summary":
      return <TextDiffSummary />;
    case "hashtag-extractor":
      return <HashtagExtractor />;
    case "email-extractor":
      return <EmailExtractor />;
    case "url-extractor":
      return <UrlExtractor />;
    case "age-calculator":
      return <AgeCalculator />;
    case "days-between":
      return <DaysBetweenDates />;
    case "date-adder":
      return <DateAdder />;
    case "percentage-calculator":
      return <PercentageCalculator />;
    case "percentage-change":
      return <PercentageChangeCalc />;
    case "bmi-calculator":
      return <BmiCalculator />;
    case "bmr-calorie":
      return <BmrCalorieCalc />;
    case "unit-converter":
      return <UnitConverter />;
    case "coin-toss":
      return <CoinToss />;
    case "dice-roller":
      return <DiceRoller />;
    case "spin-the-wheel":
      return <SpinTheWheel />;
    case "random-teams":
      return <RandomTeamGenerator />;
    case "random-number":
      return <RandomNumberGenerator />;
    case "world-clock":
      return <WorldClock />;
    case "timezone-converter":
      return <TimezoneConverter />;
    case "barcode-generator":
      return <BarcodeGenerator />;
    case "signature-pad":
      return <SignaturePad />;
    case "todo-list":
      return <TodoList />;
    case "habit-tracker":
      return <HabitTracker />;
    case "zip-tool":
      return <ZipTool />;
    case "stopwatch":
      return <StopwatchLaps />;
    case "countdown-timer":
      return <CountdownTimer />;
    case "json-to-csv":
      return <JsonToCsv />;
    case "json-to-yaml":
      return <JsonToYaml />;
    case "yaml-to-json":
      return <YamlToJson />;
    case "sql-formatter":
      return <SqlFormatter />;
    case "code-minifier":
      return <CodeMinifier />;
    case "css-gradient":
      return <CssGradientGenerator />;
    case "css-box-shadow":
      return <CssBoxShadowGenerator />;
    case "css-border-radius":
      return <CssBorderRadiusGenerator />;
    case "css-flexbox":
      return <CssFlexboxPlayground />;
    case "css-grid-cheat":
      return <FlexboxGridCheat />;
    case "http-status":
      return <HttpStatusLookup />;
    case "mime-lookup":
      return <MimeTypeLookup />;
    case "user-agent-parser":
      return <UserAgentParser />;
    case "cidr-calculator":
      return <Ipv4CidrCalculator />;
    case "subnet-mask":
      return <SubnetMaskConverter />;
    case "bitwise-calculator":
      return <BitwiseCalculator />;
    case "ascii-table":
      return <AsciiTableConverter />;
    case "utf8-inspector":
      return <Utf8ByteInspector />;
    case "git-command-builder":
      return <GitCommandBuilder />;
    case "gitignore-generator":
      return <GitignoreGenerator />;
    case "readme-generator":
      return <ReadmeGenerator />;
    case "semver-comparator":
      return <SemverComparator />;
    case "cron-visualizer":
      return <CronNextRuns />;
    case "jwt-builder":
      return <JwtBuilder />;
    case "hmac-generator":
      return <HmacGenerator />;
    case "keypair-generator":
      return <KeypairGenerator />;
    case "env-formatter":
      return <EnvFormatter />;
    case "markdown-table":
      return <MarkdownTableGenerator />;
    case "html-table-to-md":
      return <HtmlTableToMarkdown />;
    case "regex-cheat-sheet":
      return <RegexCheatSheet />;
    case "audio-cutter":
      return <AudioTrimTool />;
    case "resume-builder":
      return <ResumeBuilder />;
    case "resume-templates":
      return <ResumeTemplateGallery />;
    case "resume-pdf-compressor":
      return <ResumePdfCompressor />;
    case "resume-to-pdf":
      return <ResumeToPdfExport />;
    case "resume-length-checker":
      return <ResumeWordCount />;
    case "ats-resume-scanner":
      return <AtsResumeScanner />;
    case "resume-keyword-matcher":
      return <ResumeKeywordMatcher />;
    case "resume-bullet-builder":
      return <ResumeBulletEnhancer />;
    case "resume-action-verbs":
      return <ActionVerbsLibrary />;
    case "resume-summary-generator":
      return <ResumeSummaryGenerator />;
    case "cover-letter-builder":
      return <CoverLetterBuilder />;
    case "resume-plain-text":
      return <ResumeToPlainText />;
    case "resume-json-editor":
      return <ResumeJsonEditor />;
    case "resume-html-export":
      return <ResumeHtmlExport />;
    case "resume-filename-formatter":
      return <ResumeFilenameFormatter />;
    case "resume-size-checker":
      return <ResumeFileSizeChecker />;
    case "resume-redactor":
      return <ResumeRedactor />;
    case "resume-version-tracker":
      return <ResumeVersionTracker />;
    case "resume-skills-formatter":
      return <SkillsMatrixBuilder />;
    case "linkedin-headline-generator":
      return <LinkedInHeadlineBio />;
    case "star-interview-prep":
      return <StarInterviewBuilder />;
    case "job-outreach-emails":
      return <ColdEmailTemplateGen />;
    case "resignation-letter":
      return <ResignationLetterGen />;
    case "reference-sheet-builder":
      return <ReferenceSheetBuilder />;
    case "offer-comparator":
      return <SalaryOfferComparator />;
    case "resume-checklist":
      return <ResumeChecklistTool />;
    case "resume-ab-compare":
      return <ResumeScoreDiff />;
    case "interview-questions":
      return <InterviewQuestionBank />;
    case "notice-period-calc":
      return <NoticePeriodCalc />;
    case "elevator-pitch":
      return <ElevatorPitchBuilder />;
    case "portfolio-bio":
      return <PortfolioBioGenerator />;
    case "gpa-calculator":
      return <GpaCalculator />;
    case "grade-converter":
      return <GradeConverter />;
    case "career-timeline":
      return <CareerTimelineBuilder />;
    case "networking-tracker":
      return <NetworkingTracker />;
    case "salary-negotiation":
      return <SalaryNegotiationGen />;
    case "image-dpi-calc":
      return <ImageDpiCalc />;
    case "image-color-filter":
      return <ImageSepiaTint />;
    case "image-kaleidoscope":
      return <ImageMirrorTile />;
    case "og-image-generator":
      return <ImageTextBanner />;
    case "placeholder-image":
      return <PlaceholderImageGen />;
    case "color-shades-generator":
      return <HexToTailwind />;
    case "css-clamp-generator":
      return <CssClampGenerator />;
    case "image-strip-joiner":
      return <ImageStripJoiner />;
    case "svg-to-png":
      return <SvgToPngConverter />;
    case "image-metadata-viewer":
      return <ImageMetadataViewer />;
    case "pdf-info-viewer":
      return <PdfPageCounter />;
    case "pdf-add-blank-page":
      return <PdfBlankPageAdder />;
    case "pdf-duplicate-pages":
      return <PdfDuplicatePages />;
    case "pdf-even-odd-split":
      return <PdfEvenOddSplitter />;
    case "pdf-header-footer":
      return <PdfHeaderFooter />;
    case "pdf-two-up":
      return <PdfNupInfo />;
    case "text-to-pdf":
      return <TextToPdfTool />;
    case "csv-to-pdf":
      return <CsvToPdfTable />;
    case "pdf-reverse-pages":
      return <PdfReversePages />;
    case "pdf-stamp-badge":
      return <PdfStampBadge />;
    case "hourly-to-salary":
      return <HourlyToSalary />;
    case "overtime-calculator":
      return <OvertimeCalculator />;
    case "commission-calculator":
      return <CommissionCalculator />;
    case "cagr-calculator":
      return <CagrCalculator />;
    case "rule-of-72":
      return <RuleOf72Calc />;
    case "emergency-fund-calc":
      return <EmergencyFundCalc />;
    case "debt-payoff-calc":
      return <DebtPayoffCalc />;
    case "unit-price-compare":
      return <PricePerUnitCalc />;
    case "payment-fee-calc":
      return <StripeFeeCalculator />;
    case "saas-metrics-calc":
      return <SaasMrrCalculator />;
    case "markdown-to-plain":
      return <TextToTitleList />;
    case "variable-name-gen":
      return <CamelSnakeBatch />;
    case "whitespace-cleaner":
      return <RemoveEmptyLines />;
    case "text-splitter":
      return <TextChunkSplitter />;
    case "word-frequency":
      return <WordFrequencyTool />;
    case "palindrome-checker":
      return <PalindromeChecker />;
    case "text-column-align":
      return <TextColumnAligner />;
    case "list-comparator":
      return <ListComparator />;
    case "number-extractor":
      return <ExtractNumbersTool />;
    case "social-char-counter":
      return <SocialCharCounter />;
    case "running-pace-calc":
      return <PaceCalculator />;
    case "water-intake-calc":
      return <WaterIntakeCalc />;
    case "sleep-cycle-calc":
      return <SleepCycleCalc />;
    case "fuel-cost-calc":
      return <FuelCostCalculator />;
    case "electricity-cost-calc":
      return <ElectricityCostCalc />;
    case "photo-print-sizes":
      return <AspectPrintRatio />;
    case "week-number-calc":
      return <WeekNumberCalc />;
    case "meeting-overlap":
      return <MeetingTimeFinder />;
    case "roman-numerals":
      return <RomanNumeralConv />;
    case "breathing-timer":
      return <BreathingTimer />;
    case "json-path-tester":
      return <JsonPathExtractor />;
    case "json-diff":
      return <JsonDiffViewer />;
    case "curl-to-fetch":
      return <CurlToFetch />;
    case "query-string-builder":
      return <QueryStringBuilder />;
    case "csp-header-builder":
      return <CspHeaderBuilder />;
    case "cors-header-helper":
      return <CorsHeaderHelper />;
    case "security-headers-gen":
      return <SecurityHeadersGen />;
    case "sri-hash-generator":
      return <SriHashGenerator />;
    case "robots-txt-generator":
      return <RobotsTxtGenerator />;
    case "meta-tags-generator":
      return <MetaTagsGenerator />;
    case "password-strength":
      return <PasswordStrengthCalc />;
    case "passphrase-generator":
      return <PassphraseGenerator />;
    case "totp-uri-parser":
      return <OtpUriInspector />;
    case "base32-encoder":
      return <Base32Encoder />;
    case "hex-text-converter":
      return <HexTextConverter />;
    case "batch-slug-generator":
      return <UrlSlugBatch />;
    case "ip-to-binary":
      return <IpBinaryConverter />;
    case "regex-escape":
      return <RegexEscapeTool />;
    case "json-to-go":
      return <JsonToGoStruct />;
    case "json-to-zod":
      return <JsonToZodSchema />;
    case "px-to-rem":
      return <PxToRemConverter />;
    case "css-triangle":
      return <CssTriangleGenerator />;
    case "css-filter-gen":
      return <CssFilterPlayground />;
    case "css-backdrop-gen":
      return <GlassmorphismGen />;
    case "css-grid-builder":
      return <KeyframeSnippetGen />;
    case "csv-to-sql-insert":
      return <SqlInsertBuilder />;
    case "conventional-commit":
      return <ConventionalCommitGen />;
    case "changelog-generator":
      return <ChangelogFormatter />;
    case "docker-run-compose":
      return <DockerRunToCompose />;
    case "xml-formatter":
      return <XmlFormatter />;
    case "frequency-to-note":
      return <AudioNoteTuner />;
    case "bpm-delay-calc":
      return <AudioDelayCalc />;
    case "chord-intervals":
      return <ChordFinderTool />;
    case "video-bitrate-calc":
      return <VideoAspectSafeArea />;
    case "timecode-calculator":
      return <FrameRateTimecode />;
    case "stats-calculator":
      return <StatisticsCalculator />;
    case "fraction-converter":
      return <FractionDecimalConv />;
    case "quadratic-solver":
      return <QuadraticSolver />;
    case "prime-factorizer":
      return <BaseConvertBulk />;
    case "hash-verifier":
      return <HashCompareTool />;
    case "file-compressor":
      return <FileCompressor />;
    case "share-safely":
      return <ShareSafelyBlur />;
    case "clipboard-history":
      return <ClipboardHistory />;
    case "duplicate-finder":
      return <DuplicateFinder />;
    case "password-generator":
      return <PasswordGenerator />;
    case "image-fit-100kb":
      return <ImageFit100Kb />;
    case "batch-rename":
      return <BatchRenameZip />;
    case "pdf-to-images":
      return <PdfToImages />;
    case "ocr-extract-text":
      return <OcrExtractText />;
    case "video-compressor":
      return <VideoCompressor />;
    case "video-to-gif":
      return <VideoToGif />;
    default:
      return null;
  }
}

export default function ToolRenderer({ tool }: { tool: ToolItem }) {
  const { pushRecent } = useLocalTools();

  useEffect(() => {
    pushRecent(tool.slug);
  }, [tool.slug, pushRecent]);

  const content =
    tool.platform === "desktop" ? (
      <DesktopOnlyPreview
        slug={tool.slug}
        name={tool.name}
        description={tool.description}
      />
    ) : (
      renderTool(tool.slug)
    );
  const accent = CATEGORY_ACCENTS[tool.category];

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="space-y-4 border-b border-stone-200 pb-5 dark:border-white/[0.08]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300/80 bg-[#fafaf8] px-3 py-1.5 text-sm font-medium text-stone-700 no-underline transition hover:border-stone-500 hover:text-stone-950 dark:border-white/[0.08] dark:bg-[#18181b] dark:text-zinc-300 dark:hover:border-white/[0.22] dark:hover:text-zinc-50"
          >
            <ArrowLeft className="h-4 w-4" /> Back to all tools
          </Link>
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${accent.pill}`}
            >
              {getPlatformBadgeLabel(tool.platform)}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${accent.pill}`}
            >
              {CATEGORY_LABELS[tool.category]}
            </span>
          </div>
        </div>
        <div className="flex items-start gap-3.5">
          <span
            className={`mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent.badge}`}
          >
            {renderToolIcon(tool, "h-5 w-5")}
          </span>
          <div className="min-w-0 space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl dark:text-zinc-50">
              {tool.name}
            </h1>
            <p className="text-sm text-stone-600 sm:text-base dark:text-zinc-400">
              {tool.description}
            </p>
          </div>
        </div>
      </div>

      {content ?? (
        <div className="rounded-2xl border border-dashed border-stone-300 p-12 text-center dark:border-white/[0.12]">
          <p className="text-sm font-medium text-stone-700 dark:text-zinc-300">
            {tool.name} is not implemented yet.
          </p>
        </div>
      )}
    </div>
  );
}