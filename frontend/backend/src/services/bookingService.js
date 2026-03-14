const allowedTransitions = {
  pending: ['accepted', 'cancelled'],
  accepted: ['en_route', 'cancelled'],
  en_route: ['arrived', 'cancelled'],
  arrived: ['in_progress', 'cancelled'],
  in_progress: ['completed', 'cancelled'],
  completed: [],
  cancelled: [],
};

const canTransition = (fromStatus, toStatus) => {
  return allowedTransitions[fromStatus]?.includes(toStatus);
};

module.exports = { canTransition };
