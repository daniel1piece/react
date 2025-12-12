// Componente de el pie de la pagina web.
import LinkGroup from '../layouts/LinkGroup';
import { companyInfoLinks, companyExploreLinks, companyHelpLinks, companyPolicyLinks } from '../data/footerLinkService';
import { companyLinkList } from '../content/footer/linkList';

const companyLinks = companyLinkList(companyInfoLinks);
const exploreLinks = companyLinkList(companyExploreLinks);
const helpLinks = companyLinkList(companyHelpLinks);
const policyLinks = companyLinkList(companyPolicyLinks);

const Footer = () => {
    return (
        <footer className="footer">
            <LinkGroup linkList={companyLinks} text={'Company'} />
            <LinkGroup linkList={exploreLinks} text={'Explore'} />
            <LinkGroup linkList={helpLinks} text={'Help'} />
            <LinkGroup linkList={policyLinks} text={'Policy'} />
        </footer>
    );
};

export default Footer;