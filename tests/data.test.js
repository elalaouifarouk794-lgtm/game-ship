import test from 'node:test';
import assert from 'node:assert/strict';
import { people, missionData, vehicles } from '../src/data.js';

test('the survivor roster has five unique playable characters', () => {
  assert.equal(people.length, 5);
  assert.equal(new Set(people.map(person => person.id)).size, 5);
  assert.ok(people.every(person => person.name && person.skill && person.ability));
});

test('the campaign and vehicle roster are ready to play', () => {
  assert.equal(missionData.length, 15);
  assert.ok(missionData.every(mission => mission.name && mission.objective && mission.place));
  assert.deepEqual(new Set(vehicles.map(vehicle => vehicle.type)), new Set([
    'sports car', 'SUV', 'pickup truck', 'motorcycle', 'off-road vehicle'
  ]));
});
