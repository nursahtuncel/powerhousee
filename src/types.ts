/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Program {
  id: string;
  title: string;
  description: string;
  image: string;
  detailUrl: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  features: string[];
  unavailableFeatures: string[];
  isPopular?: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  category: string;
  description: string;
  instruction: string;
  image: string;
}
