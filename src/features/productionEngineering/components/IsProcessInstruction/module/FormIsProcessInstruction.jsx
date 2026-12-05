import { zodResolver } from '@hookform/resolvers/zod';
import React, { useEffect, useMemo, useState } from 'react';
import { FormProvider, useFieldArray, useForm } from 'react-hook-form';
import z from 'zod';
import { id } from 'zod/v4/locales';
import { normalizeTime } from '../../../../../Time/date';
import { useGetFullAccess } from '../../../../../hooks/auth/authApi';

import FormIsProcessInstructionJsx from '../template/FormIsProcessInstructionJsx';
import { useGetProductsAll } from '../../../../product_wareHouse/Api/productsApi';
import useSelectOptions from '../../../../dropDown/dropDownHook';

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
  moldAndBlankCooling: z.boolean(),
  useBurnerForConveyor: z.boolean(),
  useBurnerForCrossConveyor: z.boolean(),
  blankOilType: z.string().min(1, 'وارد کردن این قسمت الزامی است'),
  coolantType: z.string().min(1, 'وارد کردن این قسمت الزامی است'),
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
  machineSpeed: '',
  lineNumber: '',
  productWeight: '',
  efficiency: '',
  validationTime: '',
  date: '',
  speed: '',
  bowlDiameter: '',
  forehearthZone1: '',
  forehearthZone2: '',
  forehearthZone3: '',
  feederTemperature: '',
  orificeDiameter: '',
  plungerGrooveDiameter: '',
  backLaghmehNumber: '',
  spacerNumber: '',
  bladeNumber: '',
  scoopNumber: '',
  troughNumber: '',
  deflectorNumber: '',
  mold: '',
  baffle: '',
  plunger: '',
  neckRing: '',
  guideRing: '',
  plungerCoolerTube: '',
  funnel: '',
  brassTong: '',
  bottomPlate: '',
  blank: '',
  blowHead: '',
  temple: '',
  productHeight: '',
  conveyorCoolingFan: '',
  machineCoolingFan: '',
  machineAirPressure: '',
  takeoutAirPressure: '',
  valveBlockAirPressure: '',
  baffleAirPressure: '',
  settleBlowAirPressure: '',
  finalBlowAirPressure: '',
  moldTemperature: '',
  moldAndBlankCooling: true,
  useBurnerForConveyor: true,
  useBurnerForCrossConveyor: true,
  blankOilType: '',
  coolantType: '',
  crossConveyorSpeed1: '',
  crossConveyorSpeed2: '',
  crossConveyorSpeed3: '',
  crossConveyorSpeed4: '',
  transferSpeed1: '',
  transferSpeed2: '',
  transferSpeed3: '',
  transferSpeed4: '',
  transferSpeed5: '',
  machineConveyorSpeed1: '',
  machineConveyorSpeed2: '',
  tubeSpeed: '',
  annealingChainSpeed: '',
  machineSpeed2: '',
  punchHeight: '',
  punchTrip: '',
  adjustUnit: '',
  dropNumber: '',
  coolingStart: '',
  coolingStop: '',
  shearStart: '',
  shearSpeed: '',
  shearAcc: '',
  shearDec: '',
  reference1: '',
  reference2: '',
  reference3: '',
  frontPlungerUpper1Pressure: '',
  frontPlungerUpper2Pressure: '',
  frontPlungerUpper3Pressure: '',
  backPlungerUpper1Pressure: '',
  backPlungerUpper2Pressure: '',
  backPlungerUpper3Pressure: '',
  finalBlow1Pressure: '',
  finalBlow2Pressure: '',
  frontCountBlow1Pressure: '',
  frontCountBlow2Pressure: '',
  backCountBlow1Pressure: '',
  backCountBlow2Pressure: '',
  frontPlungerCoolingPressure: '',
  backPlungerCoolingPressure: '',
  takeoutInSpeed: '',
  takeoutOutSpeed: '',
  takeoutUpSpeed: '',
  takeoutModeSpeed: '',
  takeoutOutPosition: '',
  takeoutUpPosition: '',
  takeoutOutAngle: '',
  takeoutInAngle: '',
  takeoutUpAngle: '',
  addSpeed: '',
  minusSpeed: '',
  addSpeed1: '',
  minusSpeed1: '',
  addSpeed2: '',
  minusSpeed2: '',
  finger1ExtendedPhase: '',
  plateWaitingPhase: '',
  fingerWaitingPhase: '',
  followingSpeedCoefficient: '',
  finger1ExtendedPosition: '',
  fingerAccTime: '',
  fingerDecTime: '',
  plateRunningPosition: '',
  plateReverseSpeedCoefficient: '',
  forwardAccTime: '',
  forwardDecTime: '',
  fingerAccelerationPosition: '',
  fingerDecelerationPosition: '',
  sprayBeginDegree: '',
  sprayEndDegree: '',
  stackerQuantityNumber: '',
  stackerPhaseAdjust: '',
  scoopPaintCycle: '',
  scoopPaintBegin: '',
  scoopPaintEnd: '',
  fwdSpeed: '',
  fwdAcc: '',
  fwdDec: '',
  revSpeed: '',
  revAcc: '',
  revDec: '',
  rev1Pos: '',
  rev1Speed: '',
  rev1Acc: '',
  rev1Dec: '',
  liftSpeed: '',
  liftAcc: '',
  liftDec: '',
  fallSpeed: '',
  fallAcc: '',
  fallDec: '',
  timing: '',
  noOfSignals: '',
  runPhase: '',
  waitingTime: '',
  forwardPos: '',
  liftingPos: '',
  descendPos: '',
  cycleTime: '',
  revolveRatioNumerator: '',
  revolveRatioDenominator: '',
  speedSetting: '',
  operationFrequency: '',
  distributerSpeed: '',
  distributerAddSpeed: '',
  distributerMinusSpeed: '',
  originOffset: '',
  stopSections: '',
  distributerPhaseAdjustment: '',
  totalPhaseAdjustment: '',
  firingOrderSec1: '',
  firingOrderSec2: '',
  firingOrderSec3: '',
  firingOrderSec4: '',
  firingOrderSec5: '',
  firingOrderSec6: '',
  firingOrderSec7: '',
  firingOrderSec8: '',
  firingOrderSec9: '',
  firingOrderSec10: '',
  phaseAdjustmentSec1: '',
  phaseAdjustmentSec2: '',
  phaseAdjustmentSec3: '',
  phaseAdjustmentSec4: '',
  phaseAdjustmentSec5: '',
  phaseAdjustmentSec6: '',
  phaseAdjustmentSec7: '',
  phaseAdjustmentSec8: '',
  phaseAdjustmentSec9: '',
  phaseAdjustmentSec10: '',
  controlParams: parametrName?.map((item) => ({
    paramName: item?.name,
    begin: '',
    end: '',
    duration: '',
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
        machineSpeed: selectedInstruction?.machineSpeed ?? '',
        lineNumber: selectedInstruction?.lineNumber ?? '',
        productWeight: selectedInstruction?.productWeight ?? '',
        efficiency: selectedInstruction?.efficiency ?? '',
        validationTime: normalizeTime(
          selectedInstruction?.validationTime ?? ''
        ),
        date: selectedInstruction?.date ?? '',
        speed: selectedInstruction?.speed ?? '',
        bowlDiameter: selectedInstruction?.bowlDiameter ?? '',
        forehearthZone1: selectedInstruction?.forehearthZone1 ?? '',
        forehearthZone2: selectedInstruction?.forehearthZone2 ?? '',
        forehearthZone3: selectedInstruction?.forehearthZone3 ?? '',
        feederTemperature: selectedInstruction?.feederTemperature ?? '',
        orificeDiameter: selectedInstruction?.orificeDiameter ?? '',
        plungerGrooveDiameter: selectedInstruction?.plungerGrooveDiameter ?? '',
        backLaghmehNumber: selectedInstruction?.backLaghmehNumber ?? '',
        spacerNumber: selectedInstruction?.spacerNumber ?? '',
        bladeNumber: selectedInstruction?.bladeNumber ?? '',
        scoopNumber: selectedInstruction?.scoopNumber ?? '',
        troughNumber: selectedInstruction?.troughNumber ?? '',
        deflectorNumber: selectedInstruction?.deflectorNumber ?? '',
        mold: selectedInstruction?.mold ?? '',
        baffle: selectedInstruction?.baffle ?? '',
        plunger: selectedInstruction?.plunger ?? '',
        neckRing: selectedInstruction?.neckRing ?? '',
        guideRing: selectedInstruction?.guideRing ?? '',
        plungerCoolerTube: selectedInstruction?.plungerCoolerTube ?? '',
        funnel: selectedInstruction?.funnel ?? '',
        brassTong: selectedInstruction?.brassTong ?? '',
        bottomPlate: selectedInstruction?.bottomPlate ?? '',
        blank: selectedInstruction?.blank ?? '',
        blowHead: selectedInstruction?.blowHead ?? '',
        temple: selectedInstruction?.temple ?? '',
        productHeight: selectedInstruction?.productHeight ?? '',
        conveyorCoolingFan: selectedInstruction?.conveyorCoolingFan ?? '',
        machineCoolingFan: selectedInstruction?.machineCoolingFan ?? '',
        machineAirPressure: selectedInstruction?.machineAirPressure ?? '',
        takeoutAirPressure: selectedInstruction?.takeoutAirPressure ?? '',
        valveBlockAirPressure: selectedInstruction?.valveBlockAirPressure ?? '',
        baffleAirPressure: selectedInstruction?.baffleAirPressure ?? '',
        settleBlowAirPressure: selectedInstruction?.settleBlowAirPressure ?? '',
        finalBlowAirPressure: selectedInstruction?.finalBlowAirPressure ?? '',
        moldTemperature: selectedInstruction?.moldTemperature ?? '',
        moldAndBlankCooling: selectedInstruction?.moldAndBlankCooling ?? null,
        useBurnerForConveyor: selectedInstruction?.useBurnerForConveyor ?? null,
        useBurnerForCrossConveyor:
          selectedInstruction?.useBurnerForCrossConveyor ?? null,
        blankOilType: selectedInstruction?.blankOilType ?? '',
        coolantType: selectedInstruction?.coolantType ?? '',
        crossConveyorSpeed1: selectedInstruction?.crossConveyorSpeed1 ?? '',
        crossConveyorSpeed2: selectedInstruction?.crossConveyorSpeed2 ?? '',
        crossConveyorSpeed3: selectedInstruction?.crossConveyorSpeed3 ?? '',
        crossConveyorSpeed4: selectedInstruction?.crossConveyorSpeed4 ?? '',
        transferSpeed1: selectedInstruction?.transferSpeed1 ?? '',
        transferSpeed2: selectedInstruction?.transferSpeed2 ?? '',
        transferSpeed3: selectedInstruction?.transferSpeed3 ?? '',
        transferSpeed4: selectedInstruction?.transferSpeed4 ?? '',
        transferSpeed5: selectedInstruction?.transferSpeed5 ?? '',
        machineConveyorSpeed1: selectedInstruction?.machineConveyorSpeed1 ?? '',
        machineConveyorSpeed2: selectedInstruction?.machineConveyorSpeed2 ?? '',
        tubeSpeed: selectedInstruction?.tubeSpeed ?? '',
        annealingChainSpeed: selectedInstruction?.annealingChainSpeed ?? '',
        machineSpeed2: selectedInstruction?.machineSpeed2 ?? '',
        punchHeight: selectedInstruction?.punchHeight ?? '',
        punchTrip: selectedInstruction?.punchTrip ?? '',
        adjustUnit: selectedInstruction?.adjustUnit ?? '',
        dropNumber: selectedInstruction?.dropNumber ?? '',
        coolingStart: selectedInstruction?.coolingStart ?? '',
        coolingStop: selectedInstruction?.coolingStop ?? '',
        shearStart: selectedInstruction?.shearStart ?? '',
        shearSpeed: selectedInstruction?.shearSpeed ?? '',
        shearAcc: selectedInstruction?.shearAcc ?? '',
        shearDec: selectedInstruction?.shearDec ?? '',
        reference1: selectedInstruction?.reference1 ?? '',
        reference2: selectedInstruction?.reference2 ?? '',
        reference3: selectedInstruction?.reference3 ?? '',
        frontPlungerUpper1Pressure:
          selectedInstruction?.frontPlungerUpper1Pressure ?? '',
        frontPlungerUpper2Pressure:
          selectedInstruction?.frontPlungerUpper2Pressure ?? '',
        frontPlungerUpper3Pressure:
          selectedInstruction?.frontPlungerUpper3Pressure ?? '',
        backPlungerUpper1Pressure:
          selectedInstruction?.backPlungerUpper1Pressure ?? '',
        backPlungerUpper2Pressure:
          selectedInstruction?.backPlungerUpper2Pressure ?? '',
        backPlungerUpper3Pressure:
          selectedInstruction?.backPlungerUpper3Pressure ?? '',
        finalBlow1Pressure: selectedInstruction?.finalBlow1Pressure ?? '',
        finalBlow2Pressure: selectedInstruction?.finalBlow2Pressure,
        frontCountBlow1Pressure:
          selectedInstruction?.frontCountBlow1Pressure ?? '',
        frontCountBlow2Pressure:
          selectedInstruction?.frontCountBlow2Pressure ?? '',
        backCountBlow1Pressure:
          selectedInstruction?.backCountBlow1Pressure ?? '',
        backCountBlow2Pressure:
          selectedInstruction?.backCountBlow2Pressure ?? '',
        frontPlungerCoolingPressure:
          selectedInstruction?.frontPlungerCoolingPressure ?? '',
        backPlungerCoolingPressure:
          selectedInstruction?.backPlungerCoolingPressure ?? '',
        takeoutInSpeed: selectedInstruction?.takeoutInSpeed ?? '',
        takeoutOutSpeed: selectedInstruction?.takeoutOutSpeed ?? '',
        takeoutUpSpeed: selectedInstruction?.takeoutUpSpeed ?? '',
        takeoutModeSpeed: selectedInstruction?.takeoutModeSpeed ?? '',
        takeoutOutPosition: selectedInstruction?.takeoutOutPosition ?? '',
        takeoutUpPosition: selectedInstruction?.takeoutUpPosition ?? '',
        takeoutOutAngle: selectedInstruction?.takeoutOutAngle ?? '',
        takeoutInAngle: selectedInstruction?.takeoutInAngle ?? '',
        takeoutUpAngle: selectedInstruction?.takeoutUpAngle ?? '',
        addSpeed: selectedInstruction?.addSpeed ?? '',
        minusSpeed: selectedInstruction?.minusSpeed ?? '',
        addSpeed1: selectedInstruction?.addSpeed1 ?? '',
        minusSpeed1: selectedInstruction?.minusSpeed1 ?? '',
        addSpeed2: selectedInstruction?.addSpeed2 ?? '',
        minusSpeed2: selectedInstruction?.minusSpeed2 ?? '',
        finger1ExtendedPhase: selectedInstruction?.finger1ExtendedPhase ?? '',
        plateWaitingPhase: selectedInstruction?.plateWaitingPhase ?? '',
        fingerWaitingPhase: selectedInstruction?.fingerWaitingPhase ?? '',
        followingSpeedCoefficient:
          selectedInstruction?.followingSpeedCoefficient ?? '',
        finger1ExtendedPosition:
          selectedInstruction?.finger1ExtendedPosition ?? '',
        fingerAccTime: selectedInstruction?.fingerAccTime ?? '',
        fingerDecTime: selectedInstruction?.fingerDecTime ?? '',
        plateRunningPosition: selectedInstruction?.plateRunningPosition ?? '',
        plateReverseSpeedCoefficient:
          selectedInstruction?.plateReverseSpeedCoefficient ?? '',
        forwardAccTime: selectedInstruction?.forwardAccTime ?? '',
        forwardDecTime: selectedInstruction?.forwardDecTime ?? '',
        fingerAccelerationPosition:
          selectedInstruction?.fingerAccelerationPosition ?? '',
        fingerDecelerationPosition:
          selectedInstruction?.fingerDecelerationPosition ?? '',
        sprayBeginDegree: selectedInstruction?.sprayBeginDegree ?? '',
        sprayEndDegree: selectedInstruction?.sprayEndDegree ?? '',
        stackerQuantityNumber: selectedInstruction?.stackerQuantityNumber ?? '',
        stackerPhaseAdjust: selectedInstruction?.stackerPhaseAdjust ?? '',
        scoopPaintCycle: selectedInstruction?.scoopPaintCycle ?? '',
        scoopPaintBegin: selectedInstruction?.scoopPaintBegin ?? '',
        scoopPaintEnd: selectedInstruction?.scoopPaintEnd ?? '',
        fwdSpeed: selectedInstruction?.fwdSpeed ?? '',
        fwdAcc: selectedInstruction?.fwdAcc ?? '',
        fwdDec: selectedInstruction?.fwdDec ?? '',
        revSpeed: selectedInstruction?.revSpeed ?? '',
        revAcc: selectedInstruction?.revAcc ?? '',
        revDec: selectedInstruction?.revDec ?? '',
        rev1Pos: selectedInstruction?.rev1Pos ?? '',
        rev1Speed: selectedInstruction?.rev1Speed ?? '',
        rev1Acc: selectedInstruction?.rev1Acc ?? '',
        rev1Dec: selectedInstruction?.rev1Dec ?? '',
        liftSpeed: selectedInstruction?.liftSpeed ?? '',
        liftAcc: selectedInstruction?.liftAcc ?? '',
        liftDec: selectedInstruction?.liftDec ?? '',
        fallSpeed: selectedInstruction?.fallSpeed ?? '',
        fallAcc: selectedInstruction?.fallAcc ?? '',
        fallDec: selectedInstruction?.fallDec ?? '',
        timing: selectedInstruction?.timing ?? '',
        noOfSignals: selectedInstruction?.noOfSignals ?? '',
        runPhase: selectedInstruction?.runPhase ?? '',
        waitingTime: selectedInstruction?.waitingTime ?? '',
        forwardPos: selectedInstruction?.forwardPos ?? '',
        liftingPos: selectedInstruction?.liftingPos ?? '',
        descendPos: selectedInstruction?.descendPos ?? '',
        cycleTime: selectedInstruction?.cycleTime ?? '',
        revolveRatioNumerator: selectedInstruction?.revolveRatioNumerator ?? '',
        revolveRatioDenominator:
          selectedInstruction?.revolveRatioDenominator ?? '',
        speedSetting: selectedInstruction?.speedSetting ?? '',
        operationFrequency: selectedInstruction?.operationFrequency ?? '',
        distributerSpeed: selectedInstruction?.distributerSpeed ?? '',
        distributerAddSpeed: selectedInstruction?.distributerAddSpeed ?? '',
        distributerMinusSpeed: selectedInstruction?.distributerMinusSpeed ?? '',
        originOffset: selectedInstruction?.originOffset ?? '',
        stopSections: selectedInstruction?.stopSections ?? '',
        distributerPhaseAdjustment:
          selectedInstruction?.distributerPhaseAdjustment ?? '',
        totalPhaseAdjustment: selectedInstruction?.totalPhaseAdjustment ?? '',
        firingOrderSec1: selectedInstruction?.firingOrderSec1 ?? '',
        firingOrderSec2: selectedInstruction?.firingOrderSec2 ?? '',
        firingOrderSec3: selectedInstruction?.firingOrderSec3 ?? '',
        firingOrderSec4: selectedInstruction?.firingOrderSec4 ?? '',
        firingOrderSec5: selectedInstruction?.firingOrderSec5 ?? '',
        firingOrderSec6: selectedInstruction?.firingOrderSec6 ?? '',
        firingOrderSec7: selectedInstruction?.firingOrderSec7 ?? '',
        firingOrderSec8: selectedInstruction?.firingOrderSec8 ?? '',
        firingOrderSec9: selectedInstruction?.firingOrderSec9 ?? '',
        firingOrderSec10: selectedInstruction?.firingOrderSec10 ?? '',
        phaseAdjustmentSec1: selectedInstruction?.phaseAdjustmentSec1 ?? '',
        phaseAdjustmentSec2: selectedInstruction?.phaseAdjustmentSec2 ?? '',
        phaseAdjustmentSec3: selectedInstruction?.phaseAdjustmentSec3 ?? '',
        phaseAdjustmentSec4: selectedInstruction?.phaseAdjustmentSec4 ?? '',
        phaseAdjustmentSec5: selectedInstruction?.phaseAdjustmentSec5 ?? '',
        phaseAdjustmentSec6: selectedInstruction?.phaseAdjustmentSec6 ?? '',
        phaseAdjustmentSec7: selectedInstruction?.phaseAdjustmentSec7 ?? '',
        phaseAdjustmentSec8: selectedInstruction?.phaseAdjustmentSec8 ?? '',
        phaseAdjustmentSec9: selectedInstruction?.phaseAdjustmentSec9 ?? '',
        phaseAdjustmentSec10: selectedInstruction?.phaseAdjustmentSec10 ?? '',
        controlParams: selectedInstruction?.controlParams?.length
          ? selectedInstruction?.controlParams?.map((item) => ({
              paramName: item?.paramName ?? '',
              begin: item?.begin ?? '',
              end: item?.end ?? '',
              duration: item?.duration ?? '',
            }))
          : {
              paramName: '',
              begin: '',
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
  const findCompany = profile?.companies?.[0]?.id;

  const { data: products } = useGetProductsAll({
    companyId: findCompany,
  });

  const productList = useMemo(
    () =>
      products?.map((p) => ({
        ...p,
        id: p.productName,
        name: p.productName,
      })),
    [products]
  );
  const product = useSelectOptions(
    productList,
    'انتخاب محصول',
    watch('productName')
  );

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
            product={product}
          />
        </FormProvider>
      </div>
    </div>
  );
}

export default FormIsProcessInstruction;
