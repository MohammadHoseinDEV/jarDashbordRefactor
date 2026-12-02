import { zodResolver } from '@hookform/resolvers/zod';
import React, { useEffect } from 'react';
import { FormProvider, useFieldArray, useForm } from 'react-hook-form';
import z from 'zod';
import { id } from 'zod/v4/locales';
import { normalizeTime } from '../../../../../Time/date';
import { useGetFullAccess } from '../../../../../hooks/auth/authApi';
import FormIsProcessInstructionJsx from '../template/FormIsProcessInstructionJsx';

const instSchema = z.object({
  companyId: z.string(),
  productName: z.string().min(1, 'انتخاب محصول الزامی است'),
  productCode: z.string(),
  machineSpeed: z.coerce.number().min(1, 'وارد کردن سرعت ماشین الزامی است'),
  lineNumber: z.coerce.number().min(1, 'وارد کردن شماره خط الزامی است'),
  productWeight: z.string(),
  efficiency: z.coerce.number().min(1, 'وارد کردن راندمان الزامی است'),
  validationTime: z.string().min(1, 'وارد کردن ساعت  الزامی است'),
  date: z.string().min(1, 'وارد کردن تاریخ الزامی است'),
  speed: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  bowlDiameter: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  forehearthZone1: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  forehearthZone2: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  forehearthZone3: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  feederTemperature: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  orificeDiameter: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  plungerGrooveDiameter: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  backLaghmehNumber: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  spacerNumber: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  bladeNumber: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  scoopNumber: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  troughNumber: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  deflectorNumber: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  mold: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  baffle: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  plunger: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  neckRing: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  guideRing: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  plungerCoolerTube: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  funnel: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  brassTong: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  bottomPlate: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  blank: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  blowHead: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  temple: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  productHeight: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  conveyorCoolingFan: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  machineCoolingFan: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  machineAirPressure: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  takeoutAirPressure: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  valveBlockAirPressure: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  baffleAirPressure: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  settleBlowAirPressure: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  finalBlowAirPressure: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  moldTemperature: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  moldAndBlankCooling: true,
  useBurnerForConveyor: true,
  useBurnerForCrossConveyor: true,
  blankOilType: 'string',
  coolantType: 'string',
  crossConveyorSpeed1: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  crossConveyorSpeed2: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  crossConveyorSpeed3: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  crossConveyorSpeed4: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  transferSpeed1: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  transferSpeed2: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  transferSpeed3: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  transferSpeed4: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  transferSpeed5: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  machineConveyorSpeed1: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  machineConveyorSpeed2: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  tubeSpeed: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  annealingChainSpeed: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  machineSpeed2: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  punchHeight: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  punchTrip: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  adjustUnit: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  dropNumber: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  coolingStart: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  coolingStop: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  shearStart: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  shearSpeed: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  shearAcc: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  shearDec: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  reference1: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  reference2: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  reference3: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  frontPlungerUpper1Pressure: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  frontPlungerUpper2Pressure: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  frontPlungerUpper3Pressure: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  backPlungerUpper1Pressure: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  backPlungerUpper2Pressure: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  backPlungerUpper3Pressure: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  finalBlow1Pressure: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  finalBlow2Pressure: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  frontCountBlow1Pressure: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  frontCountBlow2Pressure: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  backCountBlow1Pressure: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  backCountBlow2Pressure: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  frontPlungerCoolingPressure: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  backPlungerCoolingPressure: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  takeoutInSpeed: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  takeoutOutSpeed: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  takeoutUpSpeed: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  takeoutModeSpeed: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  takeoutOutPosition: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  takeoutUpPosition: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  takeoutOutAngle: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  takeoutInAngle: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  takeoutUpAngle: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  addSpeed: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  minusSpeed: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  addSpeed1: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  minusSpeed1: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  addSpeed2: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  minusSpeed2: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  finger1ExtendedPhase: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  plateWaitingPhase: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  fingerWaitingPhase: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  followingSpeedCoefficient: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  finger1ExtendedPosition: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  fingerAccTime: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  fingerDecTime: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  plateRunningPosition: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  plateReverseSpeedCoefficient: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  forwardAccTime: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  forwardDecTime: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  fingerAccelerationPosition: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  fingerDecelerationPosition: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  sprayBeginDegree: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  sprayEndDegree: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  stackerQuantityNumber: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  stackerPhaseAdjust: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  scoopPaintCycle: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  scoopPaintBegin: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  scoopPaintEnd: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  fwdSpeed: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  fwdAcc: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  fwdDec: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  revSpeed: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  revAcc: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  revDec: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  rev1Pos: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  rev1Speed: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  rev1Acc: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  rev1Dec: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  liftSpeed: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  liftAcc: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  liftDec: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  fallSpeed: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  fallAcc: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  fallDec: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  timing: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  noOfSignals: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  runPhase: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  waitingTime: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  forwardPos: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  liftingPos: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  descendPos: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  cycleTime: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  revolveRatioNumerator: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  revolveRatioDenominator: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  speedSetting: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  operationFrequency: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  distributerSpeed: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  distributerAddSpeed: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  distributerMinusSpeed: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  originOffset: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  stopSections: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  distributerPhaseAdjustment: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  totalPhaseAdjustment: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  firingOrderSec1: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  firingOrderSec2: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  firingOrderSec3: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  firingOrderSec4: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  firingOrderSec5: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  firingOrderSec6: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  firingOrderSec7: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  firingOrderSec8: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  firingOrderSec9: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  firingOrderSec10: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
  phaseAdjustmentSec1: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  phaseAdjustmentSec2: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  phaseAdjustmentSec3: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  phaseAdjustmentSec4: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  phaseAdjustmentSec5: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  phaseAdjustmentSec6: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  phaseAdjustmentSec7: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  phaseAdjustmentSec8: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  phaseAdjustmentSec9: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  phaseAdjustmentSec10: z.coerce
    .number()
    .min(1, 'وارد کردن این قسمت الزامی است'),
  controlParams: z.array(
    z.object({
      paramName: z.string().min(1, 'وارد کردن این بخش الزامی است'),
      begin: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
      end: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
      duration: z.coerce.number().min(1, 'وارد کردن این قسمت الزامی است'),
    })
  ),
  defects: z
    .array(
      z.object({
        description: z.string().min(1, 'وارد کردن این بخش الزامی است'),
        reason: z.string().min(1, 'وارد کردن این بخش الزامی است'),
        correctiveAction: z.string().min(1, 'وارد کردن این بخش الزامی است'),
      })
    )
    .max(3, 'حداکثر 3 ردیف مجاز است'),
  changes: z.array(
    z.object({
      description: z.string().min(1, 'وارد کردن این بخش الزامی است'),
    })
  ),
});

const parametrName = [
  {
    id: 1,
    name: 'BLANK CLOSE',
  },
  {
    id: 2,
    name: 'BLANK COOLING 1-L',
  },
  {
    id: 3,
    name: 'FUNNEL DON',
  },
  {
    id: 4,
    name: 'PLUNGER DOWN INNER',
  },
  {
    id: 5,
    name: 'BLOW MOLD OPEN',
  },
  {
    id: 6,
    name: 'PLUNGER DOWN OUTER',
  },
  {
    id: 7,
    name: 'BLOW MOLD CLOSE',
  },
  {
    id: 8,
    name: 'BAFFL 1ST DOWN 1',
  },
  {
    id: 9,
    name: 'INVERT',
  },
  {
    id: 10,
    name: 'NECK RING OPEN',
  },
  {
    id: 11,
    name: 'BLANK OPEN',
  },
  {
    id: 12,
    name: 'BLANK COOLING 1-R',
  },
  {
    id: 13,
    name: 'REVERT',
  },
  {
    id: 14,
    name: 'VERTIC BLOW',
  },
  {
    id: 15,
    name: 'BLOW HEAD DOWN',
  },
  {
    id: 16,
    name: 'COUNTER BLOW INNER 1',
  },
  {
    id: 17,
    name: 'VERTIC BLOW OUTER',
  },
  {
    id: 18,
    name: 'COUNTER BLOW OUTER 1',
  },
  {
    id: 19,
    name: 'TONGS CLOSE',
  },
  {
    id: 20,
    name: 'VACCUM',
  },
  {
    id: 21,
    name: 'BLOW HEAD UP',
  },
  {
    id: 22,
    name: 'PUSHER PAW',
  },
  {
    id: 23,
    name: 'FINAL BLOW 1',
  },
  {
    id: 24,
    name: 'SETTLE BLOW',
  },
  {
    id: 25,
    name: 'FINAL BLOW 2',
  },
  {
    id: 26,
    name: 'FINISH COOLING/BLOW',
  },
  {
    id: 27,
    name: 'PLUNGER UP INNER 1',
  },
  {
    id: 28,
    name: 'PLUNGER UP OUTER 1',
  },
  {
    id: 29,
    name: 'BAFFLE 2 DOWN',
  },
  {
    id: 30,
    name: 'DEAD PLATE',
  },
  {
    id: 31,
    name: 'BLANK COOLING 2-L',
  },
  {
    id: 32,
    name: 'BLANK COOLING 2-R',
  },
  {
    id: 33,
    name: 'PLUNGER COOL 1 INNER',
  },
  {
    id: 34,
    name: 'PLUNGER COOL 1 OUTER',
  },
];

const initialState = {
  companyId: '',
  productName: '',
  productCode: '',
  machineSpeed: 0,
  lineNumber: 0,
  productWeight: 0,
  efficiency: 0,
  validationTime: '',
  date: '',
  speed: 0,
  bowlDiameter: 0,
  forehearthZone1: 0,
  forehearthZone2: 0,
  forehearthZone3: 0,
  feederTemperature: 0,
  orificeDiameter: 0,
  plungerGrooveDiameter: 0,
  backLaghmehNumber: 0,
  spacerNumber: 0,
  bladeNumber: 0,
  scoopNumber: 0,
  troughNumber: 0,
  deflectorNumber: 0,
  mold: 0,
  baffle: 0,
  plunger: 0,
  neckRing: 0,
  guideRing: 0,
  plungerCoolerTube: 0,
  funnel: 0,
  brassTong: 0,
  bottomPlate: 0,
  blank: 0,
  blowHead: 0,
  temple: 0,
  productHeight: 0,
  conveyorCoolingFan: 0,
  machineCoolingFan: 0,
  machineAirPressure: 0,
  takeoutAirPressure: 0,
  valveBlockAirPressure: 0,
  baffleAirPressure: 0,
  settleBlowAirPressure: 0,
  finalBlowAirPressure: 0,
  moldTemperature: 0,
  moldAndBlankCooling: true,
  useBurnerForConveyor: true,
  useBurnerForCrossConveyor: true,
  blankOilType: '',
  coolantType: '',
  crossConveyorSpeed1: 0,
  crossConveyorSpeed2: 0,
  crossConveyorSpeed3: 0,
  crossConveyorSpeed4: 0,
  transferSpeed1: 0,
  transferSpeed2: 0,
  transferSpeed3: 0,
  transferSpeed4: 0,
  transferSpeed5: 0,
  machineConveyorSpeed1: 0,
  machineConveyorSpeed2: 0,
  tubeSpeed: 0,
  annealingChainSpeed: 0,
  machineSpeed2: 0,
  punchHeight: 0,
  punchTrip: 0,
  adjustUnit: 0,
  dropNumber: 0,
  coolingStart: 0,
  coolingStop: 0,
  shearStart: 0,
  shearSpeed: 0,
  shearAcc: 0,
  shearDec: 0,
  reference1: 0,
  reference2: 0,
  reference3: 0,
  frontPlungerUpper1Pressure: 0,
  frontPlungerUpper2Pressure: 0,
  frontPlungerUpper3Pressure: 0,
  backPlungerUpper1Pressure: 0,
  backPlungerUpper2Pressure: 0,
  backPlungerUpper3Pressure: 0,
  finalBlow1Pressure: 0,
  finalBlow2Pressure: 0,
  frontCountBlow1Pressure: 0,
  frontCountBlow2Pressure: 0,
  backCountBlow1Pressure: 0,
  backCountBlow2Pressure: 0,
  frontPlungerCoolingPressure: 0,
  backPlungerCoolingPressure: 0,
  takeoutInSpeed: 0,
  takeoutOutSpeed: 0,
  takeoutUpSpeed: 0,
  takeoutModeSpeed: 0,
  takeoutOutPosition: 0,
  takeoutUpPosition: 0,
  takeoutOutAngle: 0,
  takeoutInAngle: 0,
  takeoutUpAngle: 0,
  addSpeed: 0,
  minusSpeed: 0,
  addSpeed1: 0,
  minusSpeed1: 0,
  addSpeed2: 0,
  minusSpeed2: 0,
  finger1ExtendedPhase: 0,
  plateWaitingPhase: 0,
  fingerWaitingPhase: 0,
  followingSpeedCoefficient: 0,
  finger1ExtendedPosition: 0,
  fingerAccTime: 0,
  fingerDecTime: 0,
  plateRunningPosition: 0,
  plateReverseSpeedCoefficient: 0,
  forwardAccTime: 0,
  forwardDecTime: 0,
  fingerAccelerationPosition: 0,
  fingerDecelerationPosition: 0,
  sprayBeginDegree: 0,
  sprayEndDegree: 0,
  stackerQuantityNumber: 0,
  stackerPhaseAdjust: 0,
  scoopPaintCycle: 0,
  scoopPaintBegin: 0,
  scoopPaintEnd: 0,
  fwdSpeed: 0,
  fwdAcc: 0,
  fwdDec: 0,
  revSpeed: 0,
  revAcc: 0,
  revDec: 0,
  rev1Pos: 0,
  rev1Speed: 0,
  rev1Acc: 0,
  rev1Dec: 0,
  liftSpeed: 0,
  liftAcc: 0,
  liftDec: 0,
  fallSpeed: 0,
  fallAcc: 0,
  fallDec: 0,
  timing: 0,
  noOfSignals: 0,
  runPhase: 0,
  waitingTime: 0,
  forwardPos: 0,
  liftingPos: 0,
  descendPos: 0,
  cycleTime: 0,
  revolveRatioNumerator: 0,
  revolveRatioDenominator: 0,
  speedSetting: 0,
  operationFrequency: 0,
  distributerSpeed: 0,
  distributerAddSpeed: 0,
  distributerMinusSpeed: 0,
  originOffset: 0,
  stopSections: 0,
  distributerPhaseAdjustment: 0,
  totalPhaseAdjustment: 0,
  firingOrderSec1: 0,
  firingOrderSec2: 0,
  firingOrderSec3: 0,
  firingOrderSec4: 0,
  firingOrderSec5: 0,
  firingOrderSec6: 0,
  firingOrderSec7: 0,
  firingOrderSec8: 0,
  firingOrderSec9: 0,
  firingOrderSec10: 0,
  phaseAdjustmentSec1: 0,
  phaseAdjustmentSec2: 0,
  phaseAdjustmentSec3: 0,
  phaseAdjustmentSec4: 0,
  phaseAdjustmentSec5: 0,
  phaseAdjustmentSec6: 0,
  phaseAdjustmentSec7: 0,
  phaseAdjustmentSec8: 0,
  phaseAdjustmentSec9: 0,
  phaseAdjustmentSec10: 0,
  controlParams: parametrName?.map((item) => ({
    paramName: item?.name,
    begin: 0,
    end: 0,
    duration: 0,
  })),
  defects: [
    {
      description: '',
      reason: '',
      correctiveAction: '',
    },
  ],
  changes: [
    {
      description: '',
    },
  ],
};

function FormIsProcessInstruction({
  isModalOpen,
  selectedInstruction,
  onClose,
}) {
  const methods = useForm({
    resolver: zodResolver(instSchema),
    defaultValues: initialState,
  });

  const { reset, watch } = methods;

  useEffect(() => {
    if (!isModalOpen) return;

    if (selectedInstruction) {
      reset({
        companyId: selectedInstruction?.companyId ?? '',
        productName: selectedInstruction?.productName ?? '',
        productCode: selectedInstruction?.productCode ?? '',
        machineSpeed: selectedInstruction?.machineSpeed ?? 0,
        lineNumber: selectedInstruction?.lineNumber ?? 0,
        productWeight: selectedInstruction?.productWeight ?? 0,
        efficiency: selectedInstruction?.efficiency ?? 0,
        validationTime: normalizeTime(
          selectedInstruction?.validationTime ?? ''
        ),
        date: selectedInstruction?.date ?? '',
        speed: selectedInstruction?.speed ?? 0,
        bowlDiameter: selectedInstruction?.bowlDiameter ?? 0,
        forehearthZone1: selectedInstruction?.forehearthZone1 ?? 0,
        forehearthZone2: selectedInstruction?.forehearthZone2 ?? 0,
        forehearthZone3: selectedInstruction?.forehearthZone3 ?? 0,
        feederTemperature: selectedInstruction?.feederTemperature ?? 0,
        orificeDiameter: selectedInstruction?.orificeDiameter ?? 0,
        plungerGrooveDiameter: selectedInstruction?.plungerGrooveDiameter ?? 0,
        backLaghmehNumber: selectedInstruction?.backLaghmehNumber ?? 0,
        spacerNumber: selectedInstruction?.spacerNumber ?? 0,
        bladeNumber: selectedInstruction?.bladeNumber ?? 0,
        scoopNumber: selectedInstruction?.scoopNumber ?? 0,
        troughNumber: selectedInstruction?.troughNumber ?? 0,
        deflectorNumber: selectedInstruction?.deflectorNumber ?? 0,
        mold: selectedInstruction?.mold ?? 0,
        baffle: selectedInstruction?.baffle ?? 0,
        plunger: selectedInstruction?.plunger ?? 0,
        neckRing: selectedInstruction?.neckRing ?? 0,
        guideRing: selectedInstruction?.guideRing ?? 0,
        plungerCoolerTube: selectedInstruction?.plungerCoolerTube ?? 0,
        funnel: selectedInstruction?.funnel ?? 0,
        brassTong: selectedInstruction?.brassTong ?? 0,
        bottomPlate: selectedInstruction?.bottomPlate ?? 0,
        blank: selectedInstruction?.blank ?? 0,
        blowHead: selectedInstruction?.blowHead ?? 0,
        temple: selectedInstruction?.temple ?? 0,
        productHeight: selectedInstruction?.productHeight ?? 0,
        conveyorCoolingFan: selectedInstruction?.conveyorCoolingFan ?? 0,
        machineCoolingFan: selectedInstruction?.machineCoolingFan ?? 0,
        machineAirPressure: selectedInstruction?.machineAirPressure ?? 0,
        takeoutAirPressure: selectedInstruction?.takeoutAirPressure ?? 0,
        valveBlockAirPressure: selectedInstruction?.valveBlockAirPressure ?? 0,
        baffleAirPressure: selectedInstruction?.baffleAirPressure ?? 0,
        settleBlowAirPressure: selectedInstruction?.settleBlowAirPressure ?? 0,
        finalBlowAirPressure: selectedInstruction?.finalBlowAirPressure ?? 0,
        moldTemperature: selectedInstruction?.moldTemperature ?? 0,
        moldAndBlankCooling: selectedInstruction?.moldAndBlankCooling ?? null,
        useBurnerForConveyor: selectedInstruction?.useBurnerForConveyor ?? null,
        useBurnerForCrossConveyor:
          selectedInstruction?.useBurnerForCrossConveyor ?? null,
        blankOilType: selectedInstruction?.blankOilType ?? '',
        coolantType: selectedInstruction?.coolantType ?? '',
        crossConveyorSpeed1: selectedInstruction?.crossConveyorSpeed1 ?? 0,
        crossConveyorSpeed2: selectedInstruction?.crossConveyorSpeed2 ?? 0,
        crossConveyorSpeed3: selectedInstruction?.crossConveyorSpeed3 ?? 0,
        crossConveyorSpeed4: selectedInstruction?.crossConveyorSpeed4 ?? 0,
        transferSpeed1: selectedInstruction?.transferSpeed1 ?? 0,
        transferSpeed2: selectedInstruction?.transferSpeed2 ?? 0,
        transferSpeed3: selectedInstruction?.transferSpeed3 ?? 0,
        transferSpeed4: selectedInstruction?.transferSpeed4 ?? 0,
        transferSpeed5: selectedInstruction?.transferSpeed5 ?? 0,
        machineConveyorSpeed1: selectedInstruction?.machineConveyorSpeed1 ?? 0,
        machineConveyorSpeed2: selectedInstruction?.machineConveyorSpeed2 ?? 0,
        tubeSpeed: selectedInstruction?.tubeSpeed ?? 0,
        annealingChainSpeed: selectedInstruction?.annealingChainSpeed ?? 0,
        machineSpeed2: selectedInstruction?.machineSpeed2 ?? 0,
        punchHeight: selectedInstruction?.punchHeight ?? 0,
        punchTrip: selectedInstruction?.punchTrip ?? 0,
        adjustUnit: selectedInstruction?.adjustUnit ?? 0,
        dropNumber: selectedInstruction?.dropNumber ?? 0,
        coolingStart: selectedInstruction?.coolingStart ?? 0,
        coolingStop: selectedInstruction?.coolingStop ?? 0,
        shearStart: selectedInstruction?.shearStart ?? 0,
        shearSpeed: selectedInstruction?.shearSpeed ?? 0,
        shearAcc: selectedInstruction?.shearAcc ?? 0,
        shearDec: selectedInstruction?.shearDec ?? 0,
        reference1: selectedInstruction?.reference1 ?? 0,
        reference2: selectedInstruction?.reference2 ?? 0,
        reference3: selectedInstruction?.reference3 ?? 0,
        frontPlungerUpper1Pressure:
          selectedInstruction?.frontPlungerUpper1Pressure ?? 0,
        frontPlungerUpper2Pressure:
          selectedInstruction?.frontPlungerUpper2Pressure ?? 0,
        frontPlungerUpper3Pressure:
          selectedInstruction?.frontPlungerUpper3Pressure ?? 0,
        backPlungerUpper1Pressure:
          selectedInstruction?.backPlungerUpper1Pressure ?? 0,
        backPlungerUpper2Pressure:
          selectedInstruction?.backPlungerUpper2Pressure ?? 0,
        backPlungerUpper3Pressure:
          selectedInstruction?.backPlungerUpper3Pressure ?? 0,
        finalBlow1Pressure: selectedInstruction?.finalBlow1Pressure ?? 0,
        finalBlow2Pressure: selectedInstruction?.finalBlow2Pressure,
        frontCountBlow1Pressure:
          selectedInstruction?.frontCountBlow1Pressure ?? 0,
        frontCountBlow2Pressure:
          selectedInstruction?.frontCountBlow2Pressure ?? 0,
        backCountBlow1Pressure:
          selectedInstruction?.backCountBlow1Pressure ?? 0,
        backCountBlow2Pressure:
          selectedInstruction?.backCountBlow2Pressure ?? 0,
        frontPlungerCoolingPressure:
          selectedInstruction?.frontPlungerCoolingPressure ?? 0,
        backPlungerCoolingPressure:
          selectedInstruction?.backPlungerCoolingPressure ?? 0,
        takeoutInSpeed: selectedInstruction?.takeoutInSpeed ?? 0,
        takeoutOutSpeed: selectedInstruction?.takeoutOutSpeed ?? 0,
        takeoutUpSpeed: selectedInstruction?.takeoutUpSpeed ?? 0,
        takeoutModeSpeed: selectedInstruction?.takeoutModeSpeed ?? 0,
        takeoutOutPosition: selectedInstruction?.takeoutOutPosition ?? 0,
        takeoutUpPosition: selectedInstruction?.takeoutUpPosition ?? 0,
        takeoutOutAngle: selectedInstruction?.takeoutOutAngle ?? 0,
        takeoutInAngle: selectedInstruction?.takeoutInAngle ?? 0,
        takeoutUpAngle: selectedInstruction?.takeoutUpAngle ?? 0,
        addSpeed: selectedInstruction?.addSpeed ?? 0,
        minusSpeed: selectedInstruction?.minusSpeed ?? 0,
        addSpeed1: selectedInstruction?.addSpeed1 ?? 0,
        minusSpeed1: selectedInstruction?.minusSpeed1 ?? 0,
        addSpeed2: selectedInstruction?.addSpeed2 ?? 0,
        minusSpeed2: selectedInstruction?.minusSpeed2 ?? 0,
        finger1ExtendedPhase: selectedInstruction?.finger1ExtendedPhase ?? 0,
        plateWaitingPhase: selectedInstruction?.plateWaitingPhase ?? 0,
        fingerWaitingPhase: selectedInstruction?.fingerWaitingPhase ?? 0,
        followingSpeedCoefficient:
          selectedInstruction?.followingSpeedCoefficient ?? 0,
        finger1ExtendedPosition:
          selectedInstruction?.finger1ExtendedPosition ?? 0,
        fingerAccTime: selectedInstruction?.fingerAccTime ?? 0,
        fingerDecTime: selectedInstruction?.fingerDecTime ?? 0,
        plateRunningPosition: selectedInstruction?.plateRunningPosition ?? 0,
        plateReverseSpeedCoefficient:
          selectedInstruction?.plateReverseSpeedCoefficient ?? 0,
        forwardAccTime: selectedInstruction?.forwardAccTime ?? 0,
        forwardDecTime: selectedInstruction?.forwardDecTime ?? 0,
        fingerAccelerationPosition:
          selectedInstruction?.fingerAccelerationPosition ?? 0,
        fingerDecelerationPosition:
          selectedInstruction?.fingerDecelerationPosition ?? 0,
        sprayBeginDegree: selectedInstruction?.sprayBeginDegree ?? 0,
        sprayEndDegree: selectedInstruction?.sprayEndDegree ?? 0,
        stackerQuantityNumber: selectedInstruction?.stackerQuantityNumber ?? 0,
        stackerPhaseAdjust: selectedInstruction?.stackerPhaseAdjust ?? 0,
        scoopPaintCycle: selectedInstruction?.scoopPaintCycle ?? 0,
        scoopPaintBegin: selectedInstruction?.scoopPaintBegin ?? 0,
        scoopPaintEnd: selectedInstruction?.scoopPaintEnd ?? 0,
        fwdSpeed: selectedInstruction?.fwdSpeed ?? 0,
        fwdAcc: selectedInstruction?.fwdAcc ?? 0,
        fwdDec: selectedInstruction?.fwdDec ?? 0,
        revSpeed: selectedInstruction?.revSpeed ?? 0,
        revAcc: selectedInstruction?.revAcc ?? 0,
        revDec: selectedInstruction?.revDec ?? 0,
        rev1Pos: selectedInstruction?.rev1Pos ?? 0,
        rev1Speed: selectedInstruction?.rev1Speed ?? 0,
        rev1Acc: selectedInstruction?.rev1Acc ?? 0,
        rev1Dec: selectedInstruction?.rev1Dec ?? 0,
        liftSpeed: selectedInstruction?.liftSpeed ?? 0,
        liftAcc: selectedInstruction?.liftAcc ?? 0,
        liftDec: selectedInstruction?.liftDec ?? 0,
        fallSpeed: selectedInstruction?.fallSpeed ?? 0,
        fallAcc: selectedInstruction?.fallAcc ?? 0,
        fallDec: selectedInstruction?.fallDec ?? 0,
        timing: selectedInstruction?.timing ?? 0,
        noOfSignals: selectedInstruction?.noOfSignals ?? 0,
        runPhase: selectedInstruction?.runPhase ?? 0,
        waitingTime: selectedInstruction?.waitingTime ?? 0,
        forwardPos: selectedInstruction?.forwardPos ?? 0,
        liftingPos: selectedInstruction?.liftingPos ?? 0,
        descendPos: selectedInstruction?.descendPos ?? 0,
        cycleTime: selectedInstruction?.cycleTime ?? 0,
        revolveRatioNumerator: selectedInstruction?.revolveRatioNumerator ?? 0,
        revolveRatioDenominator:
          selectedInstruction?.revolveRatioDenominator ?? 0,
        speedSetting: selectedInstruction?.speedSetting ?? 0,
        operationFrequency: selectedInstruction?.operationFrequency ?? 0,
        distributerSpeed: selectedInstruction?.distributerSpeed ?? 0,
        distributerAddSpeed: selectedInstruction?.distributerAddSpeed ?? 0,
        distributerMinusSpeed: selectedInstruction?.distributerMinusSpeed ?? 0,
        originOffset: selectedInstruction?.originOffset ?? 0,
        stopSections: selectedInstruction?.stopSections ?? 0,
        distributerPhaseAdjustment:
          selectedInstruction?.distributerPhaseAdjustment ?? 0,
        totalPhaseAdjustment: selectedInstruction?.totalPhaseAdjustment ?? 0,
        firingOrderSec1: selectedInstruction?.firingOrderSec1 ?? 0,
        firingOrderSec2: selectedInstruction?.firingOrderSec2 ?? 0,
        firingOrderSec3: selectedInstruction?.firingOrderSec3 ?? 0,
        firingOrderSec4: selectedInstruction?.firingOrderSec4 ?? 0,
        firingOrderSec5: selectedInstruction?.firingOrderSec5 ?? 0,
        firingOrderSec6: selectedInstruction?.firingOrderSec6 ?? 0,
        firingOrderSec7: selectedInstruction?.firingOrderSec7 ?? 0,
        firingOrderSec8: selectedInstruction?.firingOrderSec8 ?? 0,
        firingOrderSec9: selectedInstruction?.firingOrderSec9 ?? 0,
        firingOrderSec10: selectedInstruction?.firingOrderSec10 ?? 0,
        phaseAdjustmentSec1: selectedInstruction?.phaseAdjustmentSec1 ?? 0,
        phaseAdjustmentSec2: selectedInstruction?.phaseAdjustmentSec2 ?? 0,
        phaseAdjustmentSec3: selectedInstruction?.phaseAdjustmentSec3 ?? 0,
        phaseAdjustmentSec4: selectedInstruction?.phaseAdjustmentSec4 ?? 0,
        phaseAdjustmentSec5: selectedInstruction?.phaseAdjustmentSec5 ?? 0,
        phaseAdjustmentSec6: selectedInstruction?.phaseAdjustmentSec6 ?? 0,
        phaseAdjustmentSec7: selectedInstruction?.phaseAdjustmentSec7 ?? 0,
        phaseAdjustmentSec8: selectedInstruction?.phaseAdjustmentSec8 ?? 0,
        phaseAdjustmentSec9: selectedInstruction?.phaseAdjustmentSec9 ?? 0,
        phaseAdjustmentSec10: selectedInstruction?.phaseAdjustmentSec10 ?? 0,
        controlParams: selectedInstruction?.controlParams?.length
          ? selectedInstruction?.controlParams?.map((item) => ({
              paramName: item?.paramName ?? '',
              begin: item?.begin ?? 0,
              end: item?.end ?? 0,
              duration: item?.duration ?? 0,
            }))
          : {
              paramName: '',
              begin: 0,
              end: 0,
              duration: 0,
            },

        defects: selectedInstruction?.defects?.length
          ? selectedInstruction?.defects?.map((item) => ({
              description: item?.description ?? '',
              reason: item?.reason ?? '',
              correctiveAction: item?.correctiveAction ?? '',
            }))
          : {
              description: '',
              reason: '',
              correctiveAction: '',
            },

        changes: selectedInstruction?.changes?.length
          ? selectedInstruction?.changes?.map((item) => ({
              description: item?.description,
            }))
          : {
              description: '',
            },
      });
    } else {
      reset(initialState);
    }
  }, [selectedInstruction, reset, isModalOpen]);

  const closeHandler = () => {
    onClose();
    reset(initialState);
  };

  const { data: profile, isLoading: profileLoading } = useGetFullAccess();
  const findCompany = profile?.companies?.find((c) => c.id);

  const submitHandler = () => {};

  return (
    <div
      className={`fixed inset-0 z-50 flex h-screen items-center justify-center overflow-auto p-4 transition-opacity duration-300 ${
        isModalOpen
          ? 'pointer-events-auto opacity-100 '
          : 'pointer-events-none opacity-0'
      }`}
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={closeHandler}
      />
      <div
        className={`no-scrollbar relative flex max-h-[90vh] transform flex-col overflow-auto rounded-[15px] bg-linear-to-b from-[#1c1c1c] to-[#0c0c0c] px-6 py-4 text-white shadow-2xl transition-all duration-300 ${
          isModalOpen
            ? ' translate-y-0 scale-100 opacity-100'
            : '-translate-y-10 scale-0 opacity-0'
        }`}
      >
        <FormProvider {...methods}>
          <FormIsProcessInstructionJsx
            closeHandler={closeHandler}
            selectedInstruction={selectedInstruction}
            submitHandler={submitHandler}
          />
        </FormProvider>
      </div>
    </div>
  );
}

export default FormIsProcessInstruction;
