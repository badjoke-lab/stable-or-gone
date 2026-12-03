import stablecoinsBatchACData from '../../../data/stablecoins-batch-ac.json';
import stablecoinClassificationBatchACData from '../../../data/stablecoin-classification-batch-ac.json';
import organizationsBatchACData from '../../../data/organizations-batch-ac.json';
import relationshipsBatchACData from '../../../data/relationships-batch-ac.json';
import eventsBatchACData from '../../../data/events-batch-ac.json';
import eventDetailsBatchACData from '../../../data/event-details-batch-ac.json';
import evidenceBatchACData from '../../../data/evidence-batch-ac.json';
import knownUnknownsBatchACData from '../../../data/batch-ac-review-gaps.json';
import deploymentsBatchACData from '../../../data/batch-ac-deployments.json';
import reserveProfilesBatchACData from '../../../data/batch-ac-reserve-redemption.json';

import stablecoinsBatchAJData from '../../../data/stablecoins-batch-aj.json';
import stablecoinClassificationBatchAJData from '../../../data/stablecoin-classification-batch-aj.json';
import organizationsBatchAJData from '../../../data/organizations-batch-aj.json';
import relationshipsBatchAJData from '../../../data/relationships-batch-aj.json';
import eventsBatchAJData from '../../../data/events-batch-aj.json';
import eventDetailsBatchAJData from '../../../data/event-details-batch-aj.json';
import evidenceBatchAJData from '../../../data/evidence-batch-aj.json';
import knownUnknownsBatchAJData from '../../../data/batch-aj-review-gaps.json';
import deploymentsBatchAJData from '../../../data/batch-aj-deployments.json';
import reserveProfilesBatchAJData from '../../../data/batch-aj-reserve-redemption.json';

import stablecoinsBatchAKData from '../../../data/stablecoins-batch-ak.json';
import stablecoinClassificationBatchAKData from '../../../data/stablecoin-classification-batch-ak.json';
import organizationsBatchAKData from '../../../data/organizations-batch-ak.json';
import relationshipsBatchAKData from '../../../data/relationships-batch-ak.json';
import eventsBatchAKData from '../../../data/events-batch-ak.json';
import eventDetailsBatchAKData from '../../../data/event-details-batch-ak.json';
import evidenceBatchAKData from '../../../data/evidence-batch-ak.json';
import knownUnknownsBatchAKData from '../../../data/batch-ak-review-gaps.json';
import deploymentsBatchAKData from '../../../data/batch-ak-deployments.json';
import reserveProfilesBatchAKData from '../../../data/batch-ak-reserve-redemption.json';

import stablecoinsBatchALData from '../../../data/stablecoins-batch-al.json';
import stablecoinClassificationBatchALData from '../../../data/stablecoin-classification-batch-al.json';
import organizationsBatchALData from '../../../data/organizations-batch-al.json';
import relationshipsBatchALData from '../../../data/relationships-batch-al.json';
import eventsBatchALData from '../../../data/events-batch-al.json';
import eventDetailsBatchALData from '../../../data/event-details-batch-al.json';
import evidenceBatchALData from '../../../data/evidence-batch-al.json';
import knownUnknownsBatchALData from '../../../data/batch-al-review-gaps.json';
import deploymentsBatchALData from '../../../data/batch-al-deployments.json';
import reserveProfilesBatchALData from '../../../data/batch-al-reserve-redemption.json';

import stablecoinsBatchAMData from '../../../data/stablecoins-batch-am.json';
import stablecoinClassificationBatchAMData from '../../../data/stablecoin-classification-batch-am.json';
import organizationsBatchAMData from '../../../data/organizations-batch-am.json';
import relationshipsBatchAMData from '../../../data/relationships-batch-am.json';
import eventsBatchAMData from '../../../data/events-batch-am.json';
import eventDetailsBatchAMData from '../../../data/event-details-batch-am.json';
import evidenceBatchAMData from '../../../data/evidence-batch-am.json';
import knownUnknownsBatchAMData from '../../../data/batch-am-review-gaps.json';
import deploymentsBatchAMData from '../../../data/batch-am-deployments.json';
import reserveProfilesBatchAMData from '../../../data/batch-am-reserve-redemption.json';

import stablecoinsBatchAOData from '../../../data/stablecoins-batch-ao.json';
import stablecoinClassificationBatchAOData from '../../../data/stablecoin-classification-batch-ao.json';
import organizationsBatchAOData from '../../../data/organizations-batch-ao.json';
import relationshipsBatchAOData from '../../../data/relationships-batch-ao.json';
import eventsBatchAOData from '../../../data/events-batch-ao.json';
import eventDetailsBatchAOData from '../../../data/event-details-batch-ao.json';
import evidenceBatchAOData from '../../../data/evidence-batch-ao.json';
import knownUnknownsBatchAOData from '../../../data/batch-ao-review-gaps.json';
import reserveProfilesBatchAOData from '../../../data/batch-ao-reserve-redemption.json';
import deploymentsBatchAOData from '../../../data/batch-ao-deployments.json';
import stablecoinsBatchAPData from '../../../data/stablecoins-batch-ap.json';
import stablecoinClassificationBatchAPData from '../../../data/stablecoin-classification-batch-ap.json';
import organizationsBatchAPData from '../../../data/organizations-batch-ap.json';
import relationshipsBatchAPData from '../../../data/relationships-batch-ap.json';
import eventsBatchAPData from '../../../data/events-batch-ap.json';
import eventDetailsBatchAPData from '../../../data/event-details-batch-ap.json';
import evidenceBatchAPData from '../../../data/evidence-batch-ap.json';
import knownUnknownsBatchAPData from '../../../data/batch-ap-review-gaps.json';
import reserveProfilesBatchAPData from '../../../data/batch-ap-reserve-redemption.json';
import deploymentsBatchAPData from '../../../data/batch-ap-deployments.json';

type IdentifiedRow = { id: string; [key: string]: unknown };

const appendUniqueRows = (target: IdentifiedRow[], additions: IdentifiedRow[]) => {
  const ids = new Set(target.map((row) => row.id));
  for (const row of additions) {
    if (ids.has(row.id)) continue;
    target.push(row);
    ids.add(row.id);
  }
};

appendUniqueRows(stablecoinsBatchACData as IdentifiedRow[], stablecoinsBatchAJData as IdentifiedRow[]);
appendUniqueRows(stablecoinClassificationBatchACData as IdentifiedRow[], stablecoinClassificationBatchAJData as IdentifiedRow[]);
appendUniqueRows(organizationsBatchACData as IdentifiedRow[], organizationsBatchAJData as IdentifiedRow[]);
appendUniqueRows(relationshipsBatchACData as IdentifiedRow[], relationshipsBatchAJData as IdentifiedRow[]);
appendUniqueRows(eventsBatchACData as IdentifiedRow[], eventsBatchAJData as IdentifiedRow[]);
appendUniqueRows(eventDetailsBatchACData as IdentifiedRow[], eventDetailsBatchAJData as IdentifiedRow[]);
appendUniqueRows(evidenceBatchACData as IdentifiedRow[], evidenceBatchAJData as IdentifiedRow[]);
appendUniqueRows(knownUnknownsBatchACData as IdentifiedRow[], knownUnknownsBatchAJData as IdentifiedRow[]);
appendUniqueRows(deploymentsBatchACData as IdentifiedRow[], deploymentsBatchAJData as IdentifiedRow[]);
appendUniqueRows(reserveProfilesBatchACData as IdentifiedRow[], reserveProfilesBatchAJData as IdentifiedRow[]);

appendUniqueRows(stablecoinsBatchACData as IdentifiedRow[], stablecoinsBatchAKData as IdentifiedRow[]);
appendUniqueRows(stablecoinClassificationBatchACData as IdentifiedRow[], stablecoinClassificationBatchAKData as IdentifiedRow[]);
appendUniqueRows(organizationsBatchACData as IdentifiedRow[], organizationsBatchAKData as IdentifiedRow[]);
appendUniqueRows(relationshipsBatchACData as IdentifiedRow[], relationshipsBatchAKData as IdentifiedRow[]);
appendUniqueRows(eventsBatchACData as IdentifiedRow[], eventsBatchAKData as IdentifiedRow[]);
appendUniqueRows(eventDetailsBatchACData as IdentifiedRow[], eventDetailsBatchAKData as IdentifiedRow[]);
appendUniqueRows(evidenceBatchACData as IdentifiedRow[], evidenceBatchAKData as IdentifiedRow[]);
appendUniqueRows(knownUnknownsBatchACData as IdentifiedRow[], knownUnknownsBatchAKData as IdentifiedRow[]);
appendUniqueRows(deploymentsBatchACData as IdentifiedRow[], deploymentsBatchAKData as IdentifiedRow[]);
appendUniqueRows(reserveProfilesBatchACData as IdentifiedRow[], reserveProfilesBatchAKData as IdentifiedRow[]);

appendUniqueRows(stablecoinsBatchACData as IdentifiedRow[], stablecoinsBatchALData as IdentifiedRow[]);
appendUniqueRows(stablecoinClassificationBatchACData as IdentifiedRow[], stablecoinClassificationBatchALData as IdentifiedRow[]);
appendUniqueRows(organizationsBatchACData as IdentifiedRow[], organizationsBatchALData as IdentifiedRow[]);
appendUniqueRows(relationshipsBatchACData as IdentifiedRow[], relationshipsBatchALData as IdentifiedRow[]);
appendUniqueRows(eventsBatchACData as IdentifiedRow[], eventsBatchALData as IdentifiedRow[]);
appendUniqueRows(eventDetailsBatchACData as IdentifiedRow[], eventDetailsBatchALData as IdentifiedRow[]);
appendUniqueRows(evidenceBatchACData as IdentifiedRow[], evidenceBatchALData as IdentifiedRow[]);
appendUniqueRows(knownUnknownsBatchACData as IdentifiedRow[], knownUnknownsBatchALData as IdentifiedRow[]);
appendUniqueRows(deploymentsBatchACData as IdentifiedRow[], deploymentsBatchALData as IdentifiedRow[]);
appendUniqueRows(reserveProfilesBatchACData as IdentifiedRow[], reserveProfilesBatchALData as IdentifiedRow[]);

appendUniqueRows(stablecoinsBatchACData as IdentifiedRow[], stablecoinsBatchAMData as IdentifiedRow[]);
appendUniqueRows(stablecoinClassificationBatchACData as IdentifiedRow[], stablecoinClassificationBatchAMData as IdentifiedRow[]);
appendUniqueRows(organizationsBatchACData as IdentifiedRow[], organizationsBatchAMData as IdentifiedRow[]);
appendUniqueRows(relationshipsBatchACData as IdentifiedRow[], relationshipsBatchAMData as IdentifiedRow[]);
appendUniqueRows(eventsBatchACData as IdentifiedRow[], eventsBatchAMData as IdentifiedRow[]);
appendUniqueRows(eventDetailsBatchACData as IdentifiedRow[], eventDetailsBatchAMData as IdentifiedRow[]);
appendUniqueRows(evidenceBatchACData as IdentifiedRow[], evidenceBatchAMData as IdentifiedRow[]);
appendUniqueRows(knownUnknownsBatchACData as IdentifiedRow[], knownUnknownsBatchAMData as IdentifiedRow[]);
appendUniqueRows(deploymentsBatchACData as IdentifiedRow[], deploymentsBatchAMData as IdentifiedRow[]);
appendUniqueRows(reserveProfilesBatchACData as IdentifiedRow[], reserveProfilesBatchAMData as IdentifiedRow[]);

appendUniqueRows(stablecoinsBatchACData as IdentifiedRow[], stablecoinsBatchAOData as IdentifiedRow[]);
appendUniqueRows(stablecoinClassificationBatchACData as IdentifiedRow[], stablecoinClassificationBatchAOData as IdentifiedRow[]);
appendUniqueRows(organizationsBatchACData as IdentifiedRow[], organizationsBatchAOData as IdentifiedRow[]);
appendUniqueRows(relationshipsBatchACData as IdentifiedRow[], relationshipsBatchAOData as IdentifiedRow[]);
appendUniqueRows(eventsBatchACData as IdentifiedRow[], eventsBatchAOData as IdentifiedRow[]);
appendUniqueRows(eventDetailsBatchACData as IdentifiedRow[], eventDetailsBatchAOData as IdentifiedRow[]);
appendUniqueRows(evidenceBatchACData as IdentifiedRow[], evidenceBatchAOData as IdentifiedRow[]);
appendUniqueRows(knownUnknownsBatchACData as IdentifiedRow[], knownUnknownsBatchAOData as IdentifiedRow[]);
appendUniqueRows(reserveProfilesBatchACData as IdentifiedRow[], reserveProfilesBatchAOData as IdentifiedRow[]);
appendUniqueRows(deploymentsBatchACData as IdentifiedRow[], deploymentsBatchAOData as IdentifiedRow[]);
appendUniqueRows(stablecoinsBatchACData as IdentifiedRow[], stablecoinsBatchAPData as IdentifiedRow[]);
appendUniqueRows(stablecoinClassificationBatchACData as IdentifiedRow[], stablecoinClassificationBatchAPData as IdentifiedRow[]);
appendUniqueRows(organizationsBatchACData as IdentifiedRow[], organizationsBatchAPData as IdentifiedRow[]);
appendUniqueRows(relationshipsBatchACData as IdentifiedRow[], relationshipsBatchAPData as IdentifiedRow[]);
appendUniqueRows(eventsBatchACData as IdentifiedRow[], eventsBatchAPData as IdentifiedRow[]);
appendUniqueRows(eventDetailsBatchACData as IdentifiedRow[], eventDetailsBatchAPData as IdentifiedRow[]);
appendUniqueRows(evidenceBatchACData as IdentifiedRow[], evidenceBatchAPData as IdentifiedRow[]);
appendUniqueRows(knownUnknownsBatchACData as IdentifiedRow[], knownUnknownsBatchAPData as IdentifiedRow[]);
appendUniqueRows(reserveProfilesBatchACData as IdentifiedRow[], reserveProfilesBatchAPData as IdentifiedRow[]);
appendUniqueRows(deploymentsBatchACData as IdentifiedRow[], deploymentsBatchAPData as IdentifiedRow[]);
